import * as React from 'react';

const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="200" height="40" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M12 20L20 12M12 20L20 28M12 20H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <text x="36" y="27" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="bold" fill="hsl(var(--primary))">
      AdSync
    </text>
    <text x="115" y="27" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="500" fill="hsl(var(--foreground))">
      Network
    </text>
  </svg>
);

export default Logo;
