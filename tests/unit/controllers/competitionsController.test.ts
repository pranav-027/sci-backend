// competitions.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { type Request, type Response } from 'express';
import axios from 'axios';
import competitions from '../../../src/controllers/competitionsController';

vi.mock('axios');

describe('competitions controller', () => {
  let req: Partial<Request>;
  let res: Partial<Response>;

  beforeEach(() => {
    req = {};
    res = {
      json: vi.fn(),
      status: vi.fn().mockReturnThis(), // to allow chaining like res.status(500).json(...)
    };
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should return data when axios call is successful', async () => {
    const mockData = { competitions: ['comp1', 'comp2'] };
    (axios.get as any).mockResolvedValue({ data: mockData });

    await competitions(req as Request, res as Response);

    expect(axios.get).toHaveBeenCalledWith('https://sci-temporary-bucket.s3.us-west-2.amazonaws.com/competition.json');
    expect(res.json).toHaveBeenCalledWith(mockData);
  });

  it('should return 500 when axios call fails', async () => {
    const mockError = new Error('Network error');
    (axios.get as any).mockRejectedValue(mockError);

    await competitions(req as Request, res as Response);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'Network error' });
  });
});
