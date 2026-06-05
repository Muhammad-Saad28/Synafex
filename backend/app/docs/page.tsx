'use client';

import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

export default function ApiDoc() {
  return (
    <div className="bg-white text-black min-h-screen">
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 mt-4 px-4 text-center">Synafex API Documentation</h1>
        <SwaggerUI url="/api/swagger" />
      </div>
    </div>
  );
}
