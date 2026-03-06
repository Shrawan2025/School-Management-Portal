const Contact = require('../models/Contact');

// @desc    Submit new contact message
// @route   POST /api/contacts
// @access  Public
const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({ message: 'Message sent successfully', contact });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private/Admin
const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete contact message
// @route   DELETE /api/contacts/:id
// @access  Private/Admin
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error('Contact message not found');
    }

    await contact.deleteOne();
    res.json({ message: 'Contact message removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact message
// @route   PUT /api/contacts/:id
// @access  Private/Admin
const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (contact) {
      contact.name = req.body.name || contact.name;
      contact.email = req.body.email || contact.email;
      contact.subject = req.body.subject || contact.subject;
      contact.message = req.body.message || contact.message;

      const updatedContact = await contact.save();
      res.json(updatedContact);
    } else {
      res.status(404);
      throw new Error('Contact message not found');
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContact,
  getContacts,
  updateContact,
  deleteContact,
};
