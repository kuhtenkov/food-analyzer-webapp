import { cn } from '../../lib/cn';

const Alert = ({ className, ...props }) => (
  <div className={cn('rounded-lg border p-4', className)} {...props} />
);

const AlertDescription = ({ className, ...props }) => (
  <div className={cn('text-sm', className)} {...props} />
);

export { Alert, AlertDescription };
