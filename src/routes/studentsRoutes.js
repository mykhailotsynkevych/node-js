import { Router } from 'express';
import { celebrate, Segments } from 'celebrate';
import {
  getStudents,
  getStudentById,
  createStudent,
  deleteStudent,
  updateStudent,
} from '../controllers/studentsController.js';
import {
  getStudentsSchema,
  createStudentSchema,
  studentIdParamSchema,
  updateStudentSchema,
} from '../validations/studentsValidation.js';

import { registerUser } from '../controllers/authController.js';
import { registerUserSchema } from '../validations/authValidation.js';

const router = Router();

//Students routes

router.get('/students', celebrate(getStudentsSchema), getStudents);
router.get(
  '/students/:studentId',
  celebrate(studentIdParamSchema),
  getStudentById,
);
router.post(
  '/students',
  celebrate({ [Segments.BODY]: createStudentSchema }),
  createStudent,
);
router.delete(
  '/students/:studentId',
  celebrate(studentIdParamSchema),
  deleteStudent,
);
router.patch(
  '/students/:studentId',
  celebrate(updateStudentSchema),
  updateStudent,
);

//Auth routes

router.post('/auth/register', celebrate(registerUserSchema), registerUser);

export default router;
