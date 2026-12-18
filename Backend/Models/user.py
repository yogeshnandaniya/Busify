from sqlalchemy import Column,Integer,String,Date,Enum,CheckConstraint
from Database import Base
from datetime import date

class User(Base):
    __tablename__='user'
    id=Column(Integer,primary_key=True,index=True)
    name=Column(String(30),nullable=False)
    email=Column(String(100),unique=True,nullable=False)
    mobile=Column(String(10),unique=True,nullable=False)
    password=Column(String(255),nullable=False)
    gender=Column(Enum('Male','Female'),nullable=False)
    role=Column(Enum('User','Travel Agency','Admin'),nullable=False)
    create_at=Column(Date,default=date.today)
    photo=Column(String(255),nullable=True)
    __table_args__=(CheckConstraint("CHAR_LENGTH(mobile) = 10 AND mobile NOT REGEXP '[^0-9]'",name="check_mobile"),)
    

