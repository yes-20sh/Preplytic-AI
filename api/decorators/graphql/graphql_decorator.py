import strawberry
from typing import Callable

queries: list = []
mutations: list = []

def query(*args, **kwargs):
    """
    Decorator to register a function as a GraphQL query.
    """
    def decorator(func: Callable):
        field = strawberry.field(*args, **kwargs)(func)
        queries.append(field)
        return func
    
    if len(args) == 1 and callable(args[0]) and not isinstance(args[0], type):
        func = args[0]
        field = strawberry.field(func)
        queries.append(field)
        return func
        
    return decorator

def mutation(*args, **kwargs):
    """
    Decorator to register a function as a GraphQL mutation.
    """
    def decorator(func: Callable):
        field = strawberry.mutation(*args, **kwargs)(func)
        mutations.append(field)
        return func
    
    if len(args) == 1 and callable(args[0]) and not isinstance(args[0], type):
        func = args[0]
        field = strawberry.mutation(func)
        mutations.append(field)
        return func
        
    return decorator
