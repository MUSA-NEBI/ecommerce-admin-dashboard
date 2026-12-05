import Order from '../models/Order.js';
import Customer from '../models/Customer.js';
import Product from '../models/Product.js';

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private
export const getOrders = async (req, res, next) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (search) {
      query.orderId = { $regex: search, $options: 'i' };
    }
    if (status) query.status = status;

    const skip = (page - 1) * limit;
    const orders = await Order.find(query)
      .populate('customer', 'name email')
      .populate('items.product', 'name')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      data: orders,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer')
      .populate('items.product', 'name sku image');
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res, next) => {
  try {
    const { customer, items, paymentMethod, shippingAddress } = req.body;

    console.log('=== ORDER CREATION START ===');
    console.log('Received order request with customer ID:', customer);
    console.log('Items:', JSON.stringify(items, null, 2));
    console.log('Payment method:', paymentMethod);
    console.log('Shipping address:', JSON.stringify(shippingAddress, null, 2));

    // Validate required fields
    if (!customer) {
      console.error('Customer ID is missing');
      return res.status(400).json({
        success: false,
        message: 'Customer ID is required'
      });
    }

    if (!items || items.length === 0) {
      console.error('Order items are missing or empty');
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one item'
      });
    }

    if (!paymentMethod) {
      console.error('Payment method is missing');
      return res.status(400).json({
        success: false,
        message: 'Payment method is required'
      });
    }

    // Validate customer exists
    console.log('Looking up customer...');
    const customerDoc = await Customer.findById(customer);
    console.log('Customer lookup result:', customerDoc ? 'Found' : 'Not found');
    
    if (!customerDoc) {
      console.error('Customer not found for ID:', customer);
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    console.log('Customer found:', customerDoc.name);

    // Validate products and calculate total
    let totalAmount = 0;
    const orderItems = [];
    
    console.log(`Starting to process ${items.length} items...`);
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      console.log(`\n[Item ${i + 1}/${items.length}] Processing...`);
      console.log(`  Product ID: ${item.product}`);
      console.log(`  Quantity: ${item.quantity}`);
      
      // Validate product ID format
      if (!item.product || typeof item.product !== 'string') {
        console.error(`  Invalid product ID format:`, item.product);
        return res.status(400).json({
          success: false,
          message: `Invalid product ID format for item ${i + 1}`
        });
      }

      let product;
      try {
        product = await Product.findById(item.product);
      } catch (dbError) {
        console.error(`  Database error looking up product:`, dbError.message);
        return res.status(400).json({
          success: false,
          message: `Invalid product ID: ${item.product}`
        });
      }
      
      if (!product) {
        console.error(`  Product not found: ${item.product}`);
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product}`
        });
      }
      
      console.log(`  Product found: ${product.name}`);
      console.log(`  Stock available: ${product.stock}`);
      console.log(`  Price: $${product.price}`);
      
      if (product.stock < item.quantity) {
        console.error(`  Insufficient stock - Available: ${product.stock}, Requested: ${item.quantity}`);
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`
        });
      }
      
      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;
      console.log(`  Subtotal: $${subtotal}`);

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
      console.log(`  Stock updated to: ${product.stock}`);

      orderItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price
      });
    }

    console.log('\n✓ All items processed successfully');
    console.log('Total amount:', totalAmount);
    console.log('Creating order in database...');

    // Create order
    const order = await Order.create({
      customer,
      items: orderItems,
      totalAmount,
      paymentMethod,
      shippingAddress
    });

    console.log('✓ Order created with ID:', order.orderId);

    // Update customer stats
    customerDoc.orderCount += 1;
    customerDoc.totalSpent += totalAmount;
    await customerDoc.save();

    console.log('✓ Customer stats updated');

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email')
      .populate('items.product', 'name');

    console.log('=== ORDER CREATION SUCCESS ===\n');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: populatedOrder
    });
  } catch (error) {
    console.error('\n=== ORDER CREATION ERROR ===');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    console.error('================================\n');
    
    // Send a proper error response
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create order',
      error: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Update order
// @route   PUT /api/orders/:id
// @access  Private
export const updateOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('customer', 'name email').populate('items.product', 'name');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.json({
      success: true,
      message: 'Order updated successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify payment
// @route   POST /api/orders/:id/verify-payment
// @access  Private/Admin
export const verifyPayment = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.paymentStatus === 'paid') {
      return res.status(400).json({
        success: false,
        message: 'Payment already verified'
      });
    }

    // Update payment status
    order.paymentStatus = 'paid';
    order.paymentDetails = {
      ...order.paymentDetails,
      verifiedBy: req.user.id,
      verifiedAt: new Date(),
      paidAt: new Date()
    };

    await order.save();

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email')
      .populate('items.product', 'name');

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: populatedOrder
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Private
export const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Restore product stock
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    // Update customer stats
    const customer = await Customer.findById(order.customer);
    if (customer) {
      customer.orderCount = Math.max(0, customer.orderCount - 1);
      customer.totalSpent = Math.max(0, customer.totalSpent - order.totalAmount);
      await customer.save();
    }

    await Order.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Order deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
