from flask import Blueprint , request, jsonify
from app.controllers.todo_controller import (
    get_all_todo_controller,
    get_todo_by_id_controller,
    create_todo_controller,
    update_todo_controller,
    delete_todo_controller
)
from app.utils.jwt_utils import jwt_required


todo_bp = Blueprint('todo_bp', __name__,url_prefix='/todos')

@todo_bp.route('/',methods=['GET'])
@jwt_required
def get_todos(user_id,role):
    todos = get_all_todo_controller(user_id)
    
    return jsonify([
        {
            'id': t.id,
            'title': t.title,
            'description': t.description,
            'completed': t.completed,
            'user_id': t.user_id
        } for t in todos
    ])
   
    
@todo_bp.route('/<int:todo_id>' , methods=['GET'])
@jwt_required
def get_todo_by_id(user_id, role, todo_id):
    todo = get_todo_by_id_controller(todo_id)
    
    if not todo :
        return jsonify({'message':'Todo not found'}),404
    
    if todo.user_id != user_id:
        return jsonify({'message':'Unauthorized access'}),403
    
    return jsonify(
        {
            'id': todo.id,
            'title': todo.title,
            'description': todo.description,
            'completed': todo.completed
        }
    )
    
      
@todo_bp.route('/', methods=['POST'])
@jwt_required
def create_todo(user_id,role):
    data = request.get_json()
    
    todo = create_todo_controller(data , user_id)
    
    if not todo:
        return jsonify({'message':'Error creating todo'}),400
    
    return jsonify({
        'id': todo.id,
        'title': todo.title,
        'description': todo.description,
        'completed': todo.completed,
        'user_id': todo.user_id
    }),201
    
    
@todo_bp.route('/<int:todo_id>', methods=['PUT'])
@jwt_required
def update_todo(user_id, role, todo_id):
    
    data = request.get_json()
    todo = get_todo_by_id_controller(todo_id)
    
    if not todo:
        return jsonify({'message':'Todo not found'}),404
    
    if todo.user_id != user_id:
        return jsonify({'message':'Unauthorized access'}),403
    
    updated_todo = update_todo_controller(todo_id,data)
    
    if not updated_todo:
        return jsonify({'message':'Todo not found'}),404
    
    return jsonify({
        'message' : 'Todo updated successfully',
        'todo' : {
            'id': updated_todo.id,
            'title': updated_todo.title,
            'description': updated_todo.description,
            'completed': updated_todo.completed
        }
    }), 200
    
    
@todo_bp.route('/<int:todo_id>', methods=['DELETE'])
@jwt_required
def remove_todo(user_id,role,todo_id):
    todo = get_todo_by_id_controller(todo_id)
    
    if not todo:
        return jsonify({'message':'Todo not found'}),404
    
    if todo.user_id != user_id:
        return jsonify({'message':'Unauthorized access'}),403
    success = delete_todo_controller(todo_id)
    if not success:
        return jsonify({'message':'Error with deleting todo'}),400
    return jsonify({'message':'Todo deleted successfully'}),200
    