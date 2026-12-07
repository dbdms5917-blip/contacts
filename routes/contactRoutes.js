
const express = require('express');
const router = express.Router();

const {
  getAllContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
  bulkDeleteContacts
} = require('../controllers/contactController');

router.route('/')
  .get(getAllContacts);

router.route('/add')
  .get((req, res) => {
    res.render('add');
  })
  .post(createContact);

// 일괄 삭제 경로는 /:id 보다 위에 배치
router.route('/bulk-delete')
  .delete(bulkDeleteContacts);

router.route('/:id')
  .get(getContact)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;