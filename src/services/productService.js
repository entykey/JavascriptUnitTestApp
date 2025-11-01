class ProductService {
  constructor() {
    this.products = [];
    this.nextId = 1;
  }

  addProduct(product) {
    if (!product.name || !product.price) {
      throw new Error('Product must have name and price');
    }

    if (product.price < 0) {
      throw new Error('Price cannot be negative');
    }

    const newProduct = {
      id: this.nextId++,
      name: product.name,
      description: product.description || '',
      price: product.price,
      category: product.category || 'general',
      inStock: product.inStock !== undefined ? product.inStock : true,
      createdAt: new Date().toISOString(),
    };

    this.products.push(newProduct);
    return newProduct;
  }

  getProductById(id) {
    return this.products.find(product => product.id === id);
  }

  getAllProducts() {
    return [...this.products];
  }

  getProductsByCategory(category) {
    return this.products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  getProductsInStock() {
    return this.products.filter(product => product.inStock);
  }

  updateProduct(id, updates) {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      throw new Error('Product not found');
    }

    if (updates.price !== undefined && updates.price < 0) {
      throw new Error('Price cannot be negative');
    }

    this.products[productIndex] = {
      ...this.products[productIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return this.products[productIndex];
  }

  deleteProduct(id) {
    const productIndex = this.products.findIndex(product => product.id === id);
    
    if (productIndex === -1) {
      throw new Error('Product not found');
    }

    return this.products.splice(productIndex, 1)[0];
  }

  searchProducts(searchTerm) {
    const term = searchTerm.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  }

  getTotalInventoryValue() {
    return this.products.reduce((total, product) => {
      return total + product.price;
    }, 0);
  }
}

module.exports = ProductService;