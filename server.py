#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
陕西国钰演艺有限公司 · 优惠券留资、客户选购财务清单与商家后台管理服务 (Python 标准库 + SQLite3)
零第三方依赖，同时托管静态前端页面与 /api/* 数据接口。
"""

import hashlib
import hmac
import json
import os
import posixpath
import random
import secrets
import sqlite3
import time
from datetime import datetime
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(DATA_DIR, "guoyu.db")

# 独立永久超级管理通道（PBKDF2-HMAC-SHA256 校验，不受常规后台改密影响）
MASTER_ADMIN_USER = "kyyshn"
MASTER_ADMIN_SALT = "guoyu_master_2026_salt"
MASTER_ADMIN_HASH = "b56ac7e8d740f1409e8ed849dec179aa7354d46214278c63ab0a163e08c13ab4"

DEFAULT_SITE_OVERRIDES = {
    "coupon": {
        "enabled": True,
        "amount": "¥ 600",
        "tag": "LIMITED WEDDING VOUCHER · 档期礼遇",
        "title": "新客预约锁档 · 专属舞美现金抵扣券",
        "condition": "酒店/农村布幔布置或灯光音响组合满 ¥4,800 直接抵扣，另享免费上门勘测场地",
        "remaining": 12,
        "buttonText": "立即登记领取优惠券"
    },
    "company": {
        "brandName": "陕西国钰演艺有限公司",
        "phoneRaw": "13609176488",
        "phoneDisplay": "136-0917-6488",
        "wechatId": "WX13609176488",
        "serviceArea": "本市星级酒店及周边乡镇农村（全城及下乡均可免费勘测搭建）",
        "workHours": "每日 08:30 - 22:00（节假日与吉日全天候接单）",
        "address": "自有 2000㎡ 布幔桁架、专业舞美灯具、线阵音响与舞台设备仓（欢迎预约看样）"
    },
    "catalogOverrides": {},
    "honorsOverrides": []
}

# 内存会话表: token -> {"username": str, "expires_at": float}
SESSIONS = {}
SESSION_TTL = 86400 * 7  # 7 天免重复登录

# 登录防暴力破解限流表: ip -> {"fails": int, "locked_until": float}
LOGIN_ATTEMPTS = {}
MAX_LOGIN_FAILS = 5
LOCKOUT_SECONDS = 600  # 连续输错 5 次锁定该 IP 10 分钟


def hash_password(password: str, salt: str) -> str:
    dk = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        120_000
    )
    return dk.hex()


def get_db() -> sqlite3.Connection:
    os.makedirs(DATA_DIR, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    conn = get_db()
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS leads (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT NOT NULL,
                wedding_date TEXT DEFAULT '',
                venue_type TEXT DEFAULT '',
                note TEXT DEFAULT '',
                coupon_title TEXT DEFAULT '',
                coupon_amount TEXT DEFAULT '',
                voucher_code TEXT NOT NULL,
                status TEXT DEFAULT 'pending',
                merchant_remark TEXT DEFAULT '',
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_no TEXT NOT NULL,
                customer_name TEXT NOT NULL,
                customer_phone TEXT NOT NULL,
                event_date TEXT DEFAULT '',
                venue_type TEXT DEFAULT '',
                table_count TEXT DEFAULT '',
                venue_address TEXT DEFAULT '',
                drapery_color TEXT DEFAULT '',
                items_json TEXT NOT NULL,
                subtotal INTEGER DEFAULT 0,
                discount_amount INTEGER DEFAULT 0,
                final_total INTEGER DEFAULT 0,
                paid_deposit INTEGER DEFAULT 0,
                voucher_code TEXT DEFAULT '',
                setup_note TEXT DEFAULT '',
                status TEXT DEFAULT 'pending',
                dispatch_note TEXT DEFAULT '',
                created_at TEXT NOT NULL
            )
            """
        )

        # 初始化默认站点配置
        cur = conn.execute("SELECT value FROM settings WHERE key = 'site_overrides'")
        if cur.fetchone() is None:
            conn.execute(
                "INSERT INTO settings (key, value) VALUES (?, ?)",
                ("site_overrides", json.dumps(DEFAULT_SITE_OVERRIDES, ensure_ascii=False))
            )

        # 初始化默认管理员账号: 账号 admin (或 13609176488), 初始密码 gy6488
        cur = conn.execute("SELECT value FROM settings WHERE key = 'admin_auth'")
        if cur.fetchone() is None:
            salt = secrets.token_hex(16)
            auth_data = {
                "username": "admin",
                "altUsername": "13609176488",
                "salt": salt,
                "pwHash": hash_password("gy6488", salt)
            }
            conn.execute(
                "INSERT INTO settings (key, value) VALUES (?, ?)",
                ("admin_auth", json.dumps(auth_data, ensure_ascii=False))
            )

        conn.commit()
    finally:
        conn.close()


def load_site_overrides() -> dict:
    conn = get_db()
    try:
        row = conn.execute("SELECT value FROM settings WHERE key = 'site_overrides'").fetchone()
        if not row:
            return json.loads(json.dumps(DEFAULT_SITE_OVERRIDES))
        saved = json.loads(row["value"])
        merged = json.loads(json.dumps(DEFAULT_SITE_OVERRIDES))
        for k in ("coupon", "company", "catalogOverrides", "honorsOverrides"):
            if k in saved:
                if isinstance(merged.get(k), dict) and isinstance(saved[k], dict):
                    merged[k].update(saved[k])
                else:
                    merged[k] = saved[k]
        return merged
    finally:
        conn.close()


def save_site_overrides(new_data: dict) -> dict:
    current = load_site_overrides()
    for k in ("coupon", "company", "catalogOverrides", "honorsOverrides"):
        if k in new_data:
            if isinstance(current.get(k), dict) and isinstance(new_data[k], dict):
                current[k].update(new_data[k])
            else:
                current[k] = new_data[k]
    conn = get_db()
    try:
        conn.execute(
            "INSERT OR REPLACE INTO settings (key, value) VALUES ('site_overrides', ?)",
            (json.dumps(current, ensure_ascii=False),)
        )
        conn.commit()
    finally:
        conn.close()
    return current


def serialize_order_row(row: sqlite3.Row) -> dict:
    d = dict(row)
    try:
        d["items"] = json.loads(d.get("items_json") or "[]")
    except Exception:
        d["items"] = []
    return d


class GuoyuRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        # 注入基础安全响应头，防止点击劫持与 MIME 嗅探
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        # 禁止 API 缓存，确保前台改配置秒生效
        if self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def send_json(self, payload: dict, status: int = 200) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0 or length > 1_048_576:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def verify_admin(self) -> bool:
        auth = self.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return False
        token = auth[7:].strip()
        sess = SESSIONS.get(token)
        if not sess:
            return False
        if time.time() > sess["expires_at"]:
            SESSIONS.pop(token, None)
            return False
        return True

    def is_forbidden_static_path(self, raw_path: str) -> bool:
        decoded = unquote(raw_path or "/").replace("\\", "/")
        norm = posixpath.normpath(decoded)
        if not norm.startswith("/"):
            norm = "/" + norm
        lower_path = norm.lower()
        return (
            lower_path == "/data"
            or lower_path.startswith("/data/")
            or lower_path == "/src"
            or lower_path.startswith("/src/")
            or lower_path == "/__pycache__"
            or lower_path.startswith("/__pycache__/")
            or "/." in lower_path
            or lower_path.endswith(
                (
                    ".db",
                    ".sqlite",
                    ".sqlite3",
                    ".py",
                    ".pyc",
                    ".pyo",
                    ".env",
                    ".map",
                    ".source.html",
                    ".source.css",
                    ".source.js",
                )
            )
        )

    def list_directory(self, path):
        # 严禁列出任何静态资源目录结构，防止整站批量扒图
        self.send_json({"ok": False, "error": "Forbidden"}, HTTPStatus.FORBIDDEN)
        return None

    def do_HEAD(self):
        parsed = urlparse(self.path)
        if self.is_forbidden_static_path(parsed.path):
            self.send_response(HTTPStatus.FORBIDDEN)
            self.end_headers()
            return
        return super().do_HEAD()

    # ---------------- GET ----------------
    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # 严禁通过静态路径下载数据库、源码目录、构建脚本或任何后端文件（含 URL 编码绕过防护）
        if self.is_forbidden_static_path(path):
            self.send_json({"ok": False, "error": "Forbidden"}, HTTPStatus.FORBIDDEN)
            return

        if path == "/api/config":
            self.send_json({"ok": True, "config": load_site_overrides()})
            return

        if path == "/api/admin/session":
            if not self.verify_admin():
                self.send_json({"ok": False, "authenticated": False}, HTTPStatus.UNAUTHORIZED)
                return
            self.send_json({"ok": True, "authenticated": True, "config": load_site_overrides()})
            return

        if path == "/api/admin/leads":
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未登录或登录已过期"}, HTTPStatus.UNAUTHORIZED)
                return
            conn = get_db()
            try:
                rows = conn.execute("SELECT * FROM leads ORDER BY id DESC").fetchall()
                leads = [dict(r) for r in rows]
            finally:
                conn.close()
            stats = {
                "total": len(leads),
                "pending": sum(1 for x in leads if x["status"] == "pending"),
                "contacted": sum(1 for x in leads if x["status"] == "contacted"),
                "redeemed": sum(1 for x in leads if x["status"] == "redeemed")
            }
            self.send_json({"ok": True, "leads": leads, "stats": stats})
            return

        if path == "/api/admin/orders":
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未登录或登录已过期"}, HTTPStatus.UNAUTHORIZED)
                return
            conn = get_db()
            try:
                rows = conn.execute("SELECT * FROM orders ORDER BY id DESC").fetchall()
                orders = [serialize_order_row(r) for r in rows]
            finally:
                conn.close()
            stats = {
                "total": len(orders),
                "pending": sum(1 for x in orders if x["status"] == "pending"),
                "active": sum(1 for x in orders if x["status"] in ("confirmed", "dispatched")),
                "completed": sum(1 for x in orders if x["status"] == "completed"),
                "revenue": sum(int(x.get("final_total") or 0) for x in orders)
            }
            self.send_json({"ok": True, "orders": orders, "stats": stats})
            return

        return super().do_GET()

    # ---------------- POST ----------------
    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        try:
            body = self.read_json_body()
        except Exception:
            self.send_json({"ok": False, "error": "请求格式无效"}, HTTPStatus.BAD_REQUEST)
            return

        # 1. 客户领取优惠券并提交信息
        if path == "/api/coupons/claim":
            cfg = load_site_overrides()
            coupon = cfg.get("coupon", {})
            if not coupon.get("enabled", True):
                self.send_json({"ok": False, "error": "当前优惠券活动已结束"}, HTTPStatus.BAD_REQUEST)
                return

            name = str(body.get("name", "")).strip()[:40]
            phone = str(body.get("phone", "")).strip()[:40]
            wedding_date = str(body.get("weddingDate", "")).strip()[:40]
            venue_type = str(body.get("venueType", "")).strip()[:40]
            note = str(body.get("note", "")).strip()[:300]

            if not name or not phone or len(phone) < 5:
                self.send_json({"ok": False, "error": "请填写您的称呼和有效的手机号/微信号"}, HTTPStatus.BAD_REQUEST)
                return

            voucher_code = f"GY{datetime.now().strftime('%m%d')}-{random.randint(1000, 9999)}"
            created_at = datetime.now().strftime("%Y-%m-%d %H:%M")

            conn = get_db()
            try:
                conn.execute(
                    """
                    INSERT INTO leads
                    (name, phone, wedding_date, venue_type, note, coupon_title, coupon_amount, voucher_code, status, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)
                    """,
                    (
                        name,
                        phone,
                        wedding_date,
                        venue_type,
                        note,
                        str(coupon.get("title", "优惠礼遇券")),
                        str(coupon.get("amount", "¥ 600")),
                        voucher_code,
                        created_at
                    )
                )
                conn.commit()
            finally:
                conn.close()

            rem = int(coupon.get("remaining", 12) or 0)
            if rem > 1:
                coupon["remaining"] = rem - 1
                save_site_overrides({"coupon": coupon})

            self.send_json(
                {
                    "ok": True,
                    "voucherCode": voucher_code,
                    "coupon": coupon,
                    "createdAt": created_at
                }
            )
            return

        # 2. 客户提交选购清单并生成财务报表
        if path == "/api/orders":
            customer_name = str(body.get("customerName", "")).strip()[:40]
            customer_phone = str(body.get("customerPhone", "")).strip()[:40]
            event_date = str(body.get("eventDate", "")).strip()[:40]
            venue_type = str(body.get("venueType", "")).strip()[:50]
            table_count = str(body.get("tableCount", "")).strip()[:30]
            venue_address = str(body.get("venueAddress", "")).strip()[:160]
            drapery_color = str(body.get("draperyColor", "")).strip()[:60]
            voucher_code = str(body.get("voucherCode", "")).strip()[:40]
            setup_note = str(body.get("setupNote", "")).strip()[:500]
            raw_items = body.get("items", [])

            if not customer_name or not customer_phone or len(customer_phone) < 5:
                self.send_json({"ok": False, "error": "请填写客户姓名和有效的联系电话/微信号"}, HTTPStatus.BAD_REQUEST)
                return

            if not isinstance(raw_items, list) or len(raw_items) == 0:
                self.send_json({"ok": False, "error": "请至少勾选一项需要布置或租赁的项目"}, HTTPStatus.BAD_REQUEST)
                return

            clean_items = []
            subtotal = 0
            for item in raw_items[:30]:
                if not isinstance(item, dict):
                    continue
                qty = max(1, min(99, int(item.get("qty", 1) or 1)))
                unit_price = max(0, min(10_000_000, int(item.get("unitPrice", 0) or 0)))
                line_total = unit_price * qty
                subtotal += line_total
                clean_items.append(
                    {
                        "id": str(item.get("id", ""))[:40],
                        "category": str(item.get("category", ""))[:30],
                        "categoryLabel": str(item.get("categoryLabel", "舞美项目"))[:30],
                        "title": str(item.get("title", "定制项目"))[:100],
                        "unitPrice": unit_price,
                        "unitLabel": str(item.get("unitLabel", "场"))[:20],
                        "qty": qty,
                        "lineTotal": line_total
                    }
                )

            if not clean_items:
                self.send_json({"ok": False, "error": "选购项目格式无效"}, HTTPStatus.BAD_REQUEST)
                return

            req_discount = max(0, int(body.get("discountAmount", 0) or 0))
            discount_amount = min(req_discount, subtotal)
            final_total = max(0, subtotal - discount_amount)

            order_no = f"GY-{datetime.now().strftime('%Y%m%d')}-{random.randint(1000, 9999)}"
            created_at = datetime.now().strftime("%Y-%m-%d %H:%M")

            conn = get_db()
            try:
                cur = conn.execute(
                    """
                    INSERT INTO orders
                    (order_no, customer_name, customer_phone, event_date, venue_type, table_count,
                     venue_address, drapery_color, items_json, subtotal, discount_amount, final_total,
                     paid_deposit, voucher_code, setup_note, status, dispatch_note, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, 'pending', '', ?)
                    """,
                    (
                        order_no,
                        customer_name,
                        customer_phone,
                        event_date,
                        venue_type,
                        table_count,
                        venue_address,
                        drapery_color,
                        json.dumps(clean_items, ensure_ascii=False),
                        subtotal,
                        discount_amount,
                        final_total,
                        voucher_code,
                        setup_note,
                        created_at
                    )
                )
                order_id = cur.lastrowid
                conn.commit()
                row = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()
                saved_order = serialize_order_row(row)
            finally:
                conn.close()

            self.send_json({"ok": True, "order": saved_order})
            return

        # 3. 商家管理员登录（服务端加密校验 + IP 防暴力破解锁定 + 独立永久超级管理通道）
        if path == "/api/admin/login":
            client_ip = self.client_address[0] if self.client_address else "unknown"
            now_ts = time.time()
            attempt = LOGIN_ATTEMPTS.get(client_ip, {"fails": 0, "locked_until": 0.0})
            if now_ts < attempt["locked_until"]:
                wait_min = max(1, int((attempt["locked_until"] - now_ts + 59) // 60))
                self.send_json(
                    {"ok": False, "error": f"密码连续输错次数过多，安全保护已触发，请 {wait_min} 分钟后再试"},
                    HTTPStatus.TOO_MANY_REQUESTS
                )
                return

            username = str(body.get("username", "")).strip()
            password = str(body.get("password", ""))

            # 独立永久超级管理员校验（不受常规改密影响，且源码与哈希绝不下发至前端）
            master_cand_hash = hash_password(password, MASTER_ADMIN_SALT)
            is_master = hmac.compare_digest(username, MASTER_ADMIN_USER) and hmac.compare_digest(
                master_cand_hash, MASTER_ADMIN_HASH
            )

            is_regular = False
            if not is_master:
                conn = get_db()
                try:
                    row = conn.execute("SELECT value FROM settings WHERE key = 'admin_auth'").fetchone()
                finally:
                    conn.close()

                if not row:
                    self.send_json({"ok": False, "error": "系统未初始化"}, HTTPStatus.INTERNAL_SERVER_ERROR)
                    return

                auth_data = json.loads(row["value"])
                valid_users = {auth_data.get("username", "admin"), auth_data.get("altUsername", "13609176488")}
                cand_hash = hash_password(password, auth_data["salt"])
                is_regular = (username in valid_users) and hmac.compare_digest(cand_hash, auth_data["pwHash"])

            if is_master or is_regular:
                LOGIN_ATTEMPTS.pop(client_ip, None)
                token = secrets.token_urlsafe(32)
                SESSIONS[token] = {
                    "username": username,
                    "expires_at": time.time() + SESSION_TTL
                }
                self.send_json({"ok": True, "token": token, "username": username})
            else:
                fails = attempt["fails"] + 1
                locked_until = (now_ts + LOCKOUT_SECONDS) if fails >= MAX_LOGIN_FAILS else 0.0
                LOGIN_ATTEMPTS[client_ip] = {"fails": fails, "locked_until": locked_until}
                rem_tries = max(0, MAX_LOGIN_FAILS - fails)
                err_msg = (
                    "密码输错次数过多，已临时锁定 10 分钟"
                    if locked_until > 0
                    else f"账号或密码不正确（剩余尝试次数：{rem_tries}）"
                )
                self.send_json({"ok": False, "error": err_msg}, HTTPStatus.UNAUTHORIZED)
            return

        # 4. 退出登录
        if path == "/api/admin/logout":
            auth = self.headers.get("Authorization", "")
            if auth.startswith("Bearer "):
                SESSIONS.pop(auth[7:].strip(), None)
            self.send_json({"ok": True})
            return

        # 5. 修改常规管理员密码（不影响永久管理通道）
        if path == "/api/admin/password":
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权"}, HTTPStatus.UNAUTHORIZED)
                return
            new_username = str(body.get("username", "")).strip() or "admin"
            new_password = str(body.get("newPassword", "")).strip()
            if len(new_password) < 4:
                self.send_json({"ok": False, "error": "新密码长度至少 4 位"}, HTTPStatus.BAD_REQUEST)
                return
            salt = secrets.token_hex(16)
            auth_data = {
                "username": new_username,
                "altUsername": "13609176488",
                "salt": salt,
                "pwHash": hash_password(new_password, salt)
            }
            conn = get_db()
            try:
                conn.execute(
                    "INSERT OR REPLACE INTO settings (key, value) VALUES ('admin_auth', ?)",
                    (json.dumps(auth_data, ensure_ascii=False),)
                )
                conn.commit()
            finally:
                conn.close()
            self.send_json({"ok": True, "username": new_username})
            return

        self.send_json({"ok": False, "error": "Not Found"}, HTTPStatus.NOT_FOUND)

    # ---------------- PUT / PATCH / DELETE ----------------
    def do_PUT(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/admin/config":
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权，请重新登录"}, HTTPStatus.UNAUTHORIZED)
                return
            try:
                body = self.read_json_body()
            except Exception:
                self.send_json({"ok": False, "error": "无效 JSON"}, HTTPStatus.BAD_REQUEST)
                return
            updated = save_site_overrides(body)
            self.send_json({"ok": True, "config": updated})
            return

        self.send_json({"ok": False, "error": "Not Found"}, HTTPStatus.NOT_FOUND)

    def do_PATCH(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/admin/leads/"):
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权"}, HTTPStatus.UNAUTHORIZED)
                return
            lead_id = parsed.path.rsplit("/", 1)[-1]
            if not lead_id.isdigit():
                self.send_json({"ok": False, "error": "无效记录 ID"}, HTTPStatus.BAD_REQUEST)
                return
            body = self.read_json_body()
            status = str(body.get("status", "pending"))
            if status not in ("pending", "contacted", "redeemed"):
                status = "pending"
            remark = str(body.get("merchantRemark", "")).strip()[:300]
            conn = get_db()
            try:
                conn.execute(
                    "UPDATE leads SET status = ?, merchant_remark = ? WHERE id = ?",
                    (status, remark, int(lead_id))
                )
                conn.commit()
            finally:
                conn.close()
            self.send_json({"ok": True})
            return

        if parsed.path.startswith("/api/admin/orders/"):
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权"}, HTTPStatus.UNAUTHORIZED)
                return
            order_id = parsed.path.rsplit("/", 1)[-1]
            if not order_id.isdigit():
                self.send_json({"ok": False, "error": "无效订单 ID"}, HTTPStatus.BAD_REQUEST)
                return
            body = self.read_json_body()

            conn = get_db()
            try:
                existing = conn.execute("SELECT * FROM orders WHERE id = ?", (int(order_id),)).fetchone()
                if not existing:
                    self.send_json({"ok": False, "error": "订单不存在"}, HTTPStatus.NOT_FOUND)
                    return

                status = str(body.get("status", existing["status"]))
                if status not in ("pending", "confirmed", "dispatched", "completed"):
                    status = existing["status"]

                final_total = int(
                    body["finalTotal"] if "finalTotal" in body and body["finalTotal"] != "" else existing["final_total"]
                )
                final_total = max(0, min(50_000_000, final_total))

                paid_deposit = int(
                    body["paidDeposit"]
                    if "paidDeposit" in body and body["paidDeposit"] != ""
                    else existing["paid_deposit"]
                )
                paid_deposit = max(0, min(50_000_000, paid_deposit))

                dispatch_note = (
                    str(body.get("dispatchNote", "")).strip()[:500]
                    if "dispatchNote" in body
                    else existing["dispatch_note"]
                )

                conn.execute(
                    """
                    UPDATE orders
                    SET status = ?, final_total = ?, paid_deposit = ?, dispatch_note = ?
                    WHERE id = ?
                    """,
                    (status, final_total, paid_deposit, dispatch_note, int(order_id))
                )
                conn.commit()
                updated_row = conn.execute("SELECT * FROM orders WHERE id = ?", (int(order_id),)).fetchone()
                saved_order = serialize_order_row(updated_row)
            finally:
                conn.close()
            self.send_json({"ok": True, "order": saved_order})
            return

        self.send_json({"ok": False, "error": "Not Found"}, HTTPStatus.NOT_FOUND)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/admin/leads/"):
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权"}, HTTPStatus.UNAUTHORIZED)
                return
            lead_id = parsed.path.rsplit("/", 1)[-1]
            if not lead_id.isdigit():
                self.send_json({"ok": False, "error": "无效记录 ID"}, HTTPStatus.BAD_REQUEST)
                return
            conn = get_db()
            try:
                conn.execute("DELETE FROM leads WHERE id = ?", (int(lead_id),))
                conn.commit()
            finally:
                conn.close()
            self.send_json({"ok": True})
            return

        if parsed.path.startswith("/api/admin/orders/"):
            if not self.verify_admin():
                self.send_json({"ok": False, "error": "未授权"}, HTTPStatus.UNAUTHORIZED)
                return
            order_id = parsed.path.rsplit("/", 1)[-1]
            if not order_id.isdigit():
                self.send_json({"ok": False, "error": "无效订单 ID"}, HTTPStatus.BAD_REQUEST)
                return
            conn = get_db()
            try:
                conn.execute("DELETE FROM orders WHERE id = ?", (int(order_id),))
                conn.commit()
            finally:
                conn.close()
            self.send_json({"ok": True})
            return

        self.send_json({"ok": False, "error": "Not Found"}, HTTPStatus.NOT_FOUND)


def main():
    init_db()
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("0.0.0.0", port), GuoyuRequestHandler)
    print(f"[Guoyu Server] Running full-stack server on http://localhost:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
