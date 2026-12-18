from fastapi import APIRouter,Form,UploadFile,File
from sqlalchemy.orm import Session
from Database import Base
from Models import user

router=APIRouter(prefix='users/')

@router.post('/add-user')
def addUser(): 


