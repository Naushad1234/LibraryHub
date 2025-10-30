const { calculateStatus, mapTransaction, returnBook } = require('../controllers/transactionController');
const Transaction = require('../models/Transaction');

jest.mock('../models/Transaction');

describe('transactionController helpers', () => {
    test('calculateStatus returns correct values', () => {
        const now = new Date();
        const past = new Date(+now - 1000 * 60 * 60 * 24);
        const future = new Date(+now + 1000 * 60 * 60 * 24);

        expect(calculateStatus(now, future)).toBe('returned');
        expect(calculateStatus(null, past)).toBe('overdue');
        expect(calculateStatus(null, future)).toBe('borrowed');
    });

    test('mapTransaction returns uppercase status and safe user/book shapes', () => {
        const t = {
            _id: 'tx1',
            user: 'user1',
            book: 'book1',
            borrowedAt: new Date('2025-01-01'),
            dueDate: new Date('2025-01-15'),
            returnedAt: null,
            returnAudit: [],
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const mapped = mapTransaction(t);
        expect(mapped.status).toBe('BORROWED');
        expect(mapped.user).toBeDefined();
        expect(mapped.user._id).toBe('user1');
        expect(mapped.book._id).toBe('book1');
    });
});

describe('returnBook controller', () => {
    let req, res;

    beforeEach(() => {
        jest.clearAllMocks();
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
    });

    test('member can return own transaction', async () => {
        const transactionDoc = {
            _id: 'tx1',
            user: 'user1',
            returnedAt: null,
            dueDate: new Date(+new Date() + 1000 * 60 * 60 * 24),
            book: { _id: 'b1', availableQuantity: 0, save: jest.fn() },
            save: jest.fn().mockResolvedValue(true),
            returnAudit: [],
        };

        Transaction.findById.mockImplementation(() => ({ populate: () => Promise.resolve(transactionDoc) }));

        req = { body: { transactionId: 'tx1' }, user: { _id: 'user1', role: 'member' } };

        await returnBook(req, res);

        expect(transactionDoc.save).toHaveBeenCalled();
        expect(transactionDoc.book.save).toHaveBeenCalled();
        expect(res.json).toHaveBeenCalled();
        const returned = res.json.mock.calls[0][0];
        expect(returned.status).toBe('RETURNED');
    });

    test('admin can return another user transaction and audit is recorded', async () => {
        const transactionDoc = {
            _id: 'tx2',
            user: 'user2',
            returnedAt: null,
            dueDate: new Date(+new Date() + 1000 * 60 * 60 * 24),
            book: { _id: 'b2', availableQuantity: 0, save: jest.fn() },
            save: jest.fn().mockResolvedValue(true),
            returnAudit: [],
        };

        Transaction.findById.mockImplementation(() => ({ populate: () => Promise.resolve(transactionDoc) }));

        req = { body: { transactionId: 'tx2', reason: 'admin forced return' }, user: { _id: 'admin1', role: 'admin' } };

        await returnBook(req, res);

        expect(transactionDoc.save).toHaveBeenCalled();
        expect(transactionDoc.book.save).toHaveBeenCalled();
        expect(transactionDoc.returnAudit.length).toBeGreaterThanOrEqual(1);
        expect(transactionDoc.returnAudit[0].reason).toBe('admin forced return');
        expect(res.json).toHaveBeenCalled();
        const returned = res.json.mock.calls[0][0];
        expect(returned.status).toBe('RETURNED');
        expect(Array.isArray(returned.returnAudit)).toBe(true);
    });
});
