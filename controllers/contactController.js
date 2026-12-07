
const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

// @desc 전체 연락처 조회
// @route GET /contacts
const getAllContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.render("getAll", { contacts });
});

// @desc 새 연락처 추가
// @route POST /contacts/add
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;

  if (!name) {
    return res.status(400).send("이름은 필수 입력 항목입니다.");
  }

  await Contact.create({ name, email, phone });
  res.redirect("/contacts");
});

// @desc 수정할 연락처 조회
// @route GET /contacts/:id
const getContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  res.render("update", { contact });
});

// @desc 연락처 수정 저장
// @route PUT /contacts/:id
const updateContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;

  await Contact.findByIdAndUpdate(req.params.id, {
    name,
    email,
    phone
  });

  res.redirect("/contacts");
});

// @desc 연락처 개별 삭제
// @route DELETE /contacts/:id
const deleteContact = asyncHandler(async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.redirect("/contacts");
});

// @desc 선택한 연락처 일괄 삭제
// @route DELETE /contacts/bulk-delete
const bulkDeleteContacts = asyncHandler(async (req, res) => {
  let selectedIds = req.body.selectedIds;

  if (!selectedIds) {
    return res.redirect("/contacts");
  }

  // 체크박스가 하나만 선택된 경우 배열로 변환
  if (!Array.isArray(selectedIds)) {
    selectedIds = [selectedIds];
  }

  await Contact.deleteMany({
    _id: { $in: selectedIds }
  });

  res.redirect("/contacts");
});

// 모든 함수를 선언한 다음 마지막에 내보내기
module.exports = {
  getAllContacts,
  createContact,
  getContact,
  updateContact,
  deleteContact,
  bulkDeleteContacts
};