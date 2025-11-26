from app.models import db

class Todo(db.Model):
    __tablename__= 'todo'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    description = db.Column(db.Text , nullable=True)
    completed = db.Column(db.Boolean, default=False)
    user_id = db.Column(db.Integer , db.ForeignKey('user.id'), nullable=False)