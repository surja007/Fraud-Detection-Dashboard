// Mock alerts data (replace with database)
let alerts = [];

exports.getAllAlerts = async (req, res) => {
  try {
    // In production, fetch from database
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const alert = alerts.find(a => a.id === id);
    
    if (!alert) {
      return res.status(404).json({ error: 'Alert not found' });
    }

    alert.read = true;

    // In production, update database
    res.json({ message: 'Alert marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.markAllAsRead = async (req, res) => {
  try {
    alerts.forEach(alert => {
      alert.read = true;
    });

    // In production, update database
    res.json({ message: 'All alerts marked as read' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
