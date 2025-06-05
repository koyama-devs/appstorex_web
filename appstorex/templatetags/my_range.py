"""
Created on 21-09-2013

@author: Bum
"""

from django import template

register = template.Library()


@register.filter(name="times")
def times(number):
    return range(number)
