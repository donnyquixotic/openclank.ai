import unittest

from shop.cart import Cart


class CartTest(unittest.TestCase):
    def test_subtotal_adds_each_line(self):
        cart = Cart()
        cart.add("mug", 2)
        cart.add("pin")
        self.assertEqual(cart.subtotal(), 3550)

    def test_unknown_product_is_refused(self):
        with self.assertRaises(KeyError):
            Cart().add("sofa")

    def test_total_is_subtotal_and_tax(self):
        cart = Cart()
        cart.add("tee")
        self.assertEqual(cart.total(), cart.subtotal() + cart.tax())
