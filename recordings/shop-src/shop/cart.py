"""A cart: what a customer means to buy, and what it comes to."""

from shop.catalog import PRODUCTS, price_of

TAX_BPS = 825  # 8.25%, in basis points


class Cart:
    def __init__(self) -> None:
        self.lines: dict[str, int] = {}

    def add(self, sku: str, quantity: int = 1) -> None:
        if sku not in PRODUCTS:
            raise KeyError(sku)
        if quantity < 1:
            raise ValueError("quantity must be at least 1")
        self.lines[sku] = self.lines.get(sku, 0) + quantity

    def remove(self, sku: str) -> None:
        self.lines.pop(sku, None)

    def subtotal(self) -> int:
        return sum(price_of(sku) * count for sku, count in self.lines.items())

    def tax(self) -> int:
        return self.subtotal() * TAX_BPS // 10000

    def total(self) -> int:
        return self.subtotal() + self.tax()
