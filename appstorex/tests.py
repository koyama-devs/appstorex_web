"""
This file demonstrates writing tests using the unittest module. These will pass
when you run "manage.py test".

Replace this with more appropriate tests for your application.
"""

from django.test.client import Client
from django.utils import unittest


class ViewTest(unittest.TestCase):
    def setUp(self):
        self.client = Client()

    def test_register_page(self):
        data = {
            "username": "chuchoa",
            "email": "hihig9@gmail.com",
            "password1": "hihihi00",
            "password2": "hihihi00",
        }
        response = self.client.post("/register/", data)
        self.assertEqual(response.status_code, 302)

    def test_app_save(self):
        response = self.client.login(username="chuchoa", password="hihihi00")
        self.assertTrue(response)
        data = {
            "url": "http://www.example.com/",
            "title": "Test URL",
            "tags": "test-tag",
            "category": 1,
            "image": "site_media/upload_images/hay.png",
        }

        response = self.client.post("/save/", data)
        self.assertEqual(response.status_code, 302)
        response = self.client.get("/user/chinkarahoi/")
        self.assertTrue(
            "http://www.example.com/".encode(encoding="utf_8", errors="strict")
            in response.content
        )
        self.assertTrue(
            "Test URL".encode(encoding="utf_8", errors="strict") in response.content
        )
        self.assertTrue(
            "test-tag".encode(encoding="utf_8", errors="strict") in response.content
        )
