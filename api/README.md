# Preplytic AI API

This is the backend API for Preplytic AI, built with FastAPI and Strawberry GraphQL.

## Prerequisites

- Python 3.10+
- `pip`

## Setup & Installation

1. Create a virtual environment and activate it:
   ```bash
   python -m venv .venv
   source .venv/Scripts/activate  # On Windows
   # source .venv/bin/activate    # On macOS/Linux
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

The project uses `taskipy` as a task runner.

Start the development server with live reload:
```bash
task dev
```

The server will run at `http://0.0.0.0:8000`. You can visit the GraphQL playground at `http://localhost:8000/graphql`.

## GraphQL Schema

The GraphQL schema is automatically generated whenever the Uvicorn server reloads, and is saved as `schema.gql` in the root directory.

To manually generate the schema, run:
```bash
task schema
```

## Type Checking

Run mypy type checking with:
```bash
task typecheck
```
