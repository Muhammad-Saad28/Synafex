describe('Navigation and Routes Verification', () => {
  beforeEach(() => {
    // Assuming the dev server runs on localhost:3000
    cy.visit('http://localhost:3000');
  });

  it('navigates to all new marketing pages', () => {
    const pages = [
      { name: 'Products', path: '/products' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Pricing', path: '/pricing' },
      { name: 'Free Tools', path: '/free-tools' },
      { name: 'Resources', path: '/resources' },
      { name: 'Contact Sales', path: '/contact-sales' }
    ];

    pages.forEach(page => {
      // Navigate to the page
      cy.visit(`http://localhost:3000${page.path}`);
      
      // Verify page loads without error and displays the hero or badge
      cy.get('.badge, .hero-title').should('exist');
    });
  });
});
