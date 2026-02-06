from typing import Optional

from sqlalchemy.orm import Session
from sqlalchemy import or_

from app import models, schemas


def get_employee(db: Session, employee_id: int):
    return db.query(models.Employee).filter(models.Employee.id == employee_id).first()


def get_employee_by_email(db: Session, email: str):
    return db.query(models.Employee).filter(models.Employee.email == email).first()


def get_employees(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    search: Optional[str] = None,
    department: Optional[str] = None,
):
    query = db.query(models.Employee)

    if search:
        like_term = f"%{search}%"
        query = query.filter(
            or_(
                models.Employee.first_name.ilike(like_term),
                models.Employee.last_name.ilike(like_term),
                models.Employee.email.ilike(like_term),
            )
        )

    if department:
        query = query.filter(models.Employee.department == department)

    return query.order_by(models.Employee.id.desc()).offset(skip).limit(limit).all()


def create_employee(db: Session, employee: schemas.EmployeeCreate):
    db_employee = models.Employee(**employee.model_dump())
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee


def update_employee(db: Session, employee_id: int, employee: schemas.EmployeeUpdate):
    db_employee = get_employee(db, employee_id)
    if not db_employee:
        return None

    update_data = employee.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_employee, field, value)

    db.commit()
    db.refresh(db_employee)
    return db_employee


def delete_employee(db: Session, employee_id: int):
    db_employee = get_employee(db, employee_id)
    if not db_employee:
        return None

    db.delete(db_employee)
    db.commit()
    return db_employee
