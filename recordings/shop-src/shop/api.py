"""The API's routes: each handler takes a request and returns a status and a body."""

from dataclasses import dataclass, field

from shop.cart import Cart
from shop.catalog import PRODUCTS


@dataclass
class Request:
    method: str
    path: str
    client: str = "127.0.0.1"
    body: dict = field(default_factory=dict)


CARTS: dict[str, Cart] = {}


def list_products(request: Request) -> tuple[int, dict]:
    return 200, {"products": PRODUCTS}


def add_to_cart(request: Request) -> tuple[int, dict]:
    cart = CARTS.setdefault(request.client, Cart())
    try:
        cart.add(request.body["sku"], request.body.get("quantity", 1))
    except (KeyError, ValueError) as error:
        return 400, {"error": str(error)}
    return 200, {"lines": cart.lines}


def cart_total(request: Request) -> tuple[int, dict]:
    cart = CARTS.setdefault(request.client, Cart())
    return 200, {"subtotal": cart.subtotal(), "tax": cart.tax(), "total": cart.total()}


ROUTES = {
    ("GET", "/products"): list_products,
    ("POST", "/cart"): add_to_cart,
    ("GET", "/cart/total"): cart_total,
}


def handle(request: Request) -> tuple[int, dict]:
    """Answers `request` with the route's handler, or 404."""
    handler = ROUTES.get((request.method, request.path))
    if handler is None:
        return 404, {"error": "not found"}
    return handler(request)
