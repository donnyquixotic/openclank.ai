import unittest

from shop import api
from shop.api import Request, handle


class ApiTest(unittest.TestCase):
    def setUp(self):
        api.CARTS.clear()

    def test_products_are_listed(self):
        status, body = handle(Request("GET", "/products"))
        self.assertEqual(status, 200)
        self.assertIn("mug", body["products"])

    def test_adding_to_the_cart_changes_the_total(self):
        handle(Request("POST", "/cart", body={"sku": "mug", "quantity": 2}))
        status, body = handle(Request("GET", "/cart/total"))
        self.assertEqual(status, 200)
        self.assertEqual(body["subtotal"], 2900)

    def test_unknown_route_is_404(self):
        self.assertEqual(handle(Request("GET", "/nope"))[0], 404)
