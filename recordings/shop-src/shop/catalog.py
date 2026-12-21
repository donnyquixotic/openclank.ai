"""The products the shop sells, with prices in cents."""

PRODUCTS = {
    "mug": {"name": "Enamel mug", "price": 1450},
    "tee": {"name": "Cotton tee", "price": 2400},
    "cap": {"name": "Canvas cap", "price": 1995},
    "pin": {"name": "Brass pin", "price": 650},
}


def price_of(sku: str) -> int:
    """The price of one `sku`, in cents."""
    return PRODUCTS[sku]["price"]
