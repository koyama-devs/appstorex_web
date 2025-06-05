"""
Created on 21-09-2013

@author: Bum
"""

from django import template

register = template.Library()


@register.filter(name="inc")
def inc(number):
    number = number + 1
    return number
