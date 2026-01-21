import { Request, Response } from 'express';
import Item from '../models/Item';

// @desc    Get all/filtered items
// @route   GET /api/items
export const getItems = async (req: Request, res: Response) => {
  try {
    const { type, category, search } = req.query;
    
    let query: any = {};
    if (type) query.type = type;
    if (category) query.category = category;
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    const items = await Item.find(query).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new item
// @route   POST /api/items
export const createItem = async (req: Request, res: Response) => {
  try {
    const { title, category, type, location, date, description, imageUrl, contactInfo } = req.body;

    if (!title || !category || !type || !location) {
        return res.status(400).json({ message: 'Please fill in all required fields' });
    }

    if (type === 'found' && !imageUrl) {
         return res.status(400).json({ message: 'Image is mandatory for found items' });
    }

    const item = new Item({
      title,
      category,
      type,
      location,
      date: date || Date.now(),
      description,
      imageUrl,
      contactInfo
    });

    const createdItem = await item.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: (error as Error).message });
  }
};

// @desc    Get item by ID
// @route   GET /api/items/:id
export const getItemById = async (req: Request, res: Response) => {
    try {
        const item = await Item.findById(req.params.id);
        if (item) {
            res.json(item);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

// @desc    Update item
// @route   PUT /api/items/:id
export const updateItem = async (req: Request, res: Response) => {
    try {
        const item = await Item.findById(req.params.id);
        if (item) {
            Object.assign(item, req.body);
            const updatedItem = await item.save();
            res.json(updatedItem);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
export const deleteItem = async (req: Request, res: Response) => {
    try {
        const item = await Item.findByIdAndDelete(req.params.id);
        if (item) {
            res.json({ message: 'Item removed' });
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
