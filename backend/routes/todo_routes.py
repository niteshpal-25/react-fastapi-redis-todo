from fastapi import APIRouter
from schemas.todo_schema import Todo
from services.todo_service import (
    add_todo,
    get_todos
)

router = APIRouter()

@router.post("/todos")
def create_todo(todo: Todo):

    return add_todo(todo.title)


@router.get("/todos")
def fetch_todos():

    return get_todos()