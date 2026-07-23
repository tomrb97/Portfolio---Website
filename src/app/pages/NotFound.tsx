import { PrimaryButton } from '../components/PrimaryButton';

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center bg-background">
      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 text-center">
            <h1 className="text-8xl lg:text-9xl text-foreground mb-8 tracking-tight">404</h1>
            <h2 className="text-3xl lg:text-5xl text-foreground mb-6 tracking-tight">Page not found</h2>
            <p className="text-xl text-muted-foreground mb-12 mx-auto leading-relaxed">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <PrimaryButton to="/">Back to Home</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
