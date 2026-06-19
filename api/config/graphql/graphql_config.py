import strawberry
from strawberry.tools import create_type
from decorators.graphql.graphql_decorator import queries, mutations

def get_schema() -> strawberry.Schema:
    # Ensure there is at least one query to avoid schema errors
    if not queries:
        @strawberry.field
        def _health_check() -> str:
            return "OK"
        queries.append(_health_check)

    Query = create_type("Query", queries)
    
    if mutations:
        Mutation = create_type("Mutation", mutations)
        return strawberry.Schema(query=Query, mutation=Mutation)
    
    return strawberry.Schema(query=Query)

schema = get_schema()

def generate_schema_file(filepath: str = "schema.gql"):
    """
    Helper function to generate the schema to a file.
    """
    schema_str = str(schema)
    with open(filepath, "w") as f:
        f.write(schema_str)
    print(f"Schema generated at {filepath}")

# Automatically generate the schema file whenever this module is loaded (e.g. by uvicorn)
generate_schema_file()
