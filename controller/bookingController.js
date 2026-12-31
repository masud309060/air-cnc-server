const bookingService = require('../services/bookingService');

module.exports.create = async (req, res) => {
  try {
    const { email, address, hotel, totalPrice } = req.body;
    if (!address || !Array.isArray(hotel) || hotel.length === 0 || !totalPrice) {
      return res.status(400).json({
        message: 'Missing required booking fields (address, hotel, totalPrice).',
      });
    }
    const booking = await bookingService.create({
      ...req.body,
      email: email || '',
    });
    return res.status(201).json({ data: booking });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: `Something went wrong. ${e}` });
  }
};

module.exports.getBookingByEmail = async (req, res) => {
  try {
    const email = req.query.email || req.params.email;
    if (!email) {
      return res.status(400).json({ message: 'Email query parameter is required.' });
    }
    const booking = await bookingService.getBookingByEmail(email);
    return res.status(200).json({ data: booking });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: `Something went wrong. ${e}` });
  }
};

module.exports.deleteById = async (req, res) => {
  try {
    const deleted = await bookingService.deleteById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Booking not found.' });
    }
    return res.status(200).json({ data: deleted });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: `Something went wrong. ${e}` });
  }
};
