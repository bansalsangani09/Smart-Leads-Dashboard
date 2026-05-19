import { Request, Response, NextFunction } from 'express';

export const restrictTo = (...roles: ('Admin' | 'Sales User')[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ message: 'You do not have permission to perform this action' });
      return;
    }
    next();
  };
};
