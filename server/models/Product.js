import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters']
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
      uppercase: true
    },
    description: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required']
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/200'
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'out_of_stock', 'low_stock'],
      default: 'active'
    },
    lastRestocked: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Update status based on stock
productSchema.pre('save', function() {
  if (this.stock === 0) {
    this.status = 'out_of_stock';
  } else if (this.stock < 10) {
    this.status = 'low_stock';
  } else if (this.status === 'out_of_stock' || this.status === 'low_stock') {
    this.status = 'active';
  }
});

const Product = mongoose.model('Product', productSchema);

export default Product;
