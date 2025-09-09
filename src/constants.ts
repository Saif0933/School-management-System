// src/constants.ts

export enum HTTP_STATUS {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  SERVER_ERROR = 500,
}

export enum USER_ROLES {
  ADMIN = "admin",
  TEACHER = "teacher",
  STUDENT = "student",
}

export enum FEE_STATUS {
  PAID = "Paid",
  DUE = "Due",
}

export enum ATTENDANCE_STATUS {
  PRESENT = "Present",
  ABSENT = "Absent",
}

export enum SALARY_STATUS {
  PAID = "Paid",
  DUE = "Due",
}
