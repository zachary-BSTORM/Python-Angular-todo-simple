from app.models import db,Todo

# Creation d'un todo
def create_todo_controller(data,user_id):
    
    new_todo = Todo(
        title=data.get("title"),
        description=data.get("description"),
        user_id=user_id
    )
    
    db.session.add(new_todo)
    db.session.commit()
    
    return new_todo
    
# Recuperation d'un todo par son id
def get_todo_by_id_controller(todo_id):
    todo = Todo.query.get(todo_id)
    
    if not todo:
        return None
    return todo

# Recuperer tous les todos d'un utilisateur
def get_all_todo_controller(user_id):
    todos = Todo.query.filter_by(user_id=user_id).all()
    
    if not todos:
        return None
    return todos

# Mettre a jour un todo
def update_todo_controller(todo_id,todo_data):
    todo = Todo.query.get(todo_id)
    
    if todo:
        todo.title = todo_data.get("title",todo.title)
        todo.description = todo_data.get("description",todo.description)
        todo.completed = todo_data.get("completed",todo.completed)
        db.session.commit()
        return todo
    return None

# Supprimer un todo
def delete_todo_controller(todo_id):
    todo = Todo.query.get(todo_id)
    if todo:
        
        db.session.delete(todo)
        db.session.commit()
        return True
    return False