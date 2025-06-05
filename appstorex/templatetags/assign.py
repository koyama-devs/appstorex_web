"""
Created on 21-09-2013

@author: Bum
"""

from django import template

register = template.Library()


@register.filter(name="assign")
def assign(n1, n2):
    n1 = n2
    return n1
