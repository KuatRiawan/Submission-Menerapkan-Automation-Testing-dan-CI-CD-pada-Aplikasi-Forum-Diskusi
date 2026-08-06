/**
 * skenario testing
 *
 * - Login spec
 *   - should display login page correctly
 *   - should display error alert when email is invalid
 *   - should display homepage when email and password are correct
 */

describe('Login spec', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/login');
  });

  it('should display login page correctly', () => {
    // memverifikasi elemen yang harus tampak pada halaman login
    cy.get('input[placeholder="nama@email.com"]').should('be.visible');
    cy.get('input[placeholder="********"]').should('be.visible');
    cy.get('button').contains('Log In').should('be.visible');
  });

  it('should display error alert when email is invalid', () => {
    // klik tombol login tanpa mengisi email dan password
    cy.get('button').contains('Log In').click();

    // karena HTML required attribute, browser akan menghalangi submit form
    // Cypress secara otomatis memverifikasi bahwa form belum disubmit karena validasi HTML5
    // Oleh karena itu, kita coba isi data salah ke API (atau stub) jika ingin menguji API error
    
    // Tapi karena test ini hanya untuk e2e login, kita isi sembarang data salah
    cy.get('input[placeholder="nama@email.com"]').type('email-salah@email.com');
    cy.get('input[placeholder="********"]').type('password-salah');
    
    cy.get('button').contains('Log In').click();

    // Memastikan alert muncul 
    cy.on('window:alert', (str) => {
      expect(str).to.equal('email or password is wrong');
    });
  });

  it('should display homepage when email and password are correct', () => {
    // Kita isi email dan password dengan data pengguna test atau mock
    // Dalam submission ini, API sudah disediakan dan kita bisa menggunakan akun valid atau mengintercept API
    cy.intercept('POST', 'https://forum-api.dicoding.dev/v1/login', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'Login success',
        data: {
          token: 'faketoken',
        },
      },
    }).as('loginRequest');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: {
          user: {
            id: 'john_doe',
            name: 'John Doe',
            email: 'john@example.com',
            avatar: 'https://generated-image-url.jpg',
          },
        },
      },
    }).as('profileRequest');

    cy.get('input[placeholder="nama@email.com"]').type('test@example.com');
    cy.get('input[placeholder="********"]').type('passwordtest');
    
    cy.get('button').contains('Log In').click();

    cy.wait('@loginRequest');
    cy.wait('@profileRequest');

    // Memverifikasi kita kembali ke homepage
    cy.url().should('eq', 'http://localhost:5173/');
  });
});
