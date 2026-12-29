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

import { authenticate } from "../middleware/authenticate.js";

const router = Router();

//Додаємо middleware до всіх шляхів, що починаються з /students
router.use("/students", authenticate);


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

export default router;
