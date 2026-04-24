import Invoice from '../models/Invoice.js';

// Function to update overdue invoices
export const updateOverdueInvoices = async () => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Find all pending invoices with due date less than today
    const result = await Invoice.updateMany(
      {
        status: 'pending',
        dueDate: { $lt: today }
      },
      {
        $set: { status: 'overdue' }
      }
    );
    
    console.log(`✅ Updated ${result.modifiedCount} invoices to overdue status`);
    return result.modifiedCount;
  } catch (error) {
    console.error('Error updating overdue invoices:', error);
    return 0;
  }
};