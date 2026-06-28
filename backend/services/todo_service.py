from models.todo_model import todos
from redis_client import redis_client
import json

def add_todo(title):

    todo = {
        "id": len(todos) + 1,
        "title": title
    }

    todos.append(todo)

    redis_client.delete("todo_list")

    return todo


def get_todos():

    cache = redis_client.get("todo_list")

    if cache:
        return json.loads(cache)

    redis_client.set(
        "todo_list",
        json.dumps(todos),
        ex=60
    )

    return todos