describe('Pengujian Sistem Perbankan ParaBank', () => {

    const baseUrl = 'https://parabank.parasoft.com/parabank/index.htm';

    // Data akun yang digunakan bersama oleh test case
    const username = `kel2_${Date.now()}`;
    const password = 'TestBank123';

    // Fungsi mengisi formulir registrasi (aman untuk input kosong)
    function fillRegistration(firstName = 'Kelompok', user = `kel2_${Date.now()}`, pass = password) {
        const fields = {
            'customer.firstName': firstName,
            'customer.lastName': 'Dua',
            'customer.address.street': 'Jl. Merdeka No. 10',
            'customer.address.city': 'Tangerang',
            'customer.address.state': 'Banten',
            'customer.address.zipCode': '15111',
            'customer.phoneNumber': '081234567890',
            'customer.ssn': '123456789',
            'customer.username': user,
            'customer.password': pass,
            'repeatedPassword': pass
        };

        Object.entries(fields).forEach(([name, value]) => {
            cy.get(`input[name="${name}"]`).clear();

            if (value !== '') {
                cy.get(`input[name="${name}"]`).type(value);
            }
        });
    }

    // Fungsi login
    function login() {
        cy.intercept('POST', '**/login.htm*').as('loginRequest');

        cy.visit(baseUrl);
        cy.get('input[name="username"]').type(username);
        cy.get('input[name="password"]').type(password);
        cy.get('input[value="Log In"]').click();

        cy.wait('@loginRequest').its('response.statusCode').should('be.oneOf', [200, 302]);
        cy.contains('Accounts Overview', { timeout: 15000 }).should('be.visible');
    }

    // =========================================================================
    // ORANG 1 (20240801187 - Rizqi Bagas Wicaksono): Registrasi Akun Valid & Formulir Kosong
    // =========================================================================

    it('TC01 - Registrasi akun dengan data valid', () => {
        cy.intercept('POST', '**/register.htm*').as('registerValid');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        fillRegistration('Kelompok', username);

        cy.get('input[value="Register"]').click();

        cy.wait('@registerValid').its('response.statusCode').should('eq', 200);
        cy.contains('Your account was created successfully', { timeout: 15000 })
            .should('be.visible');
    });

    it('TC02 - Registrasi dengan formulir kosong', () => {
        cy.intercept('POST', '**/register.htm*').as('registerEmpty');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        cy.get('input[value="Register"]').click();

        cy.wait('@registerEmpty').its('response.statusCode').should('eq', 200);
        cy.contains('First name is required.').should('be.visible');
        cy.contains('Last name is required.').should('be.visible');
        cy.contains('Username is required.').should('be.visible');
        cy.contains('Password is required.').should('be.visible');
    });

    // =========================================================================
    // ORANG 2 (20240801119 - Fadhil Afiq Badruzzaman): Validasi Nama Depan & Username Duplikat
    // =========================================================================

    it('TC03 - Registrasi dengan nama depan kosong', () => {
        cy.intercept('POST', '**/register.htm*').as('registerNoFirst');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        fillRegistration('', `kel2_nofirst_${Date.now()}`);

        cy.get('input[value="Register"]').click();

        cy.wait('@registerNoFirst').its('response.statusCode').should('eq', 200);
        cy.contains('First name is required.').should('be.visible');
    });

    it('TC04 - Registrasi dengan username yang sudah terdaftar', () => {
        cy.intercept('POST', '**/register.htm*').as('registerDuplicate');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        fillRegistration('Kelompok', username);

        cy.get('input[value="Register"]').click();

        cy.wait('@registerDuplicate').its('response.statusCode').should('eq', 200);
        cy.contains('This username already exists.', { timeout: 10000 })
            .should('be.visible');
    });

    // =========================================================================
    // ORANG 3 (20240801001 - Salu Rahmawati): Validasi Password
    // =========================================================================

    it('TC05 - Password dan konfirmasi password berbeda', () => {
        cy.intercept('POST', '**/register.htm*').as('registerMismatch');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        fillRegistration('Kelompok', `kel2_pass_${Date.now()}`);

        cy.get('input[name="repeatedPassword"]')
            .clear()
            .type('Password999');

        cy.get('input[value="Register"]').click();

        cy.wait('@registerMismatch').its('response.statusCode').should('eq', 200);
        cy.contains('Passwords did not match.').should('be.visible');
    });

    it('TC06 - Registrasi dengan password kosong', () => {
        cy.intercept('POST', '**/register.htm*').as('registerNoPass');

        cy.visit(baseUrl);
        cy.contains('Register').click();

        fillRegistration('Kelompok', `kel2_nopass_${Date.now()}`, '');

        cy.get('input[value="Register"]').click();

        cy.wait('@registerNoPass').its('response.statusCode').should('eq', 200);
        cy.contains('Password is required.').should('be.visible');
    });

    // =========================================================================
    // ORANG 4 (20240801010 - Arum Syafitri Puspita Pratiwi): Autentikasi (Login)
    // =========================================================================

    it('TC07 - Login menggunakan akun valid', () => {
        login();

        cy.contains('Accounts Overview').should('be.visible');
    });

    it('TC08 - Login menggunakan password salah', () => {
        cy.intercept('POST', '**/login.htm*').as('loginInvalid');

        cy.visit(baseUrl);

        cy.get('input[name="username"]').type(username);
        cy.get('input[name="password"]').type('PasswordSalah123');
        cy.get('input[value="Log In"]').click();

        cy.wait('@loginInvalid').its('response.statusCode').should('eq', 200);
        cy.contains('The username and password could not be verified.', { timeout: 10000 })
            .should('be.visible');
    });

    // =========================================================================
    // ORANG 5 (20240801095 - Iis Sumarni): Manajemen Rekening
    // =========================================================================

    it('TC09 - Membuka rekening baru (Open New Account)', () => {
        login();

        cy.intercept('POST', '**/createAccount*').as('createAccount');

        cy.contains('Open New Account').click();
        cy.get('#type').select('CHECKING');

        cy.get('#fromAccountId option', { timeout: 10000 })
            .should('have.length.at.least', 1);

        cy.wait(500);
        cy.get('input[value="Open New Account"]').click();

        cy.wait('@createAccount').its('response.statusCode').should('eq', 200);

        cy.contains('Account Opened!', { timeout: 10000 }).should('be.visible');
        cy.get('#newAccountId', { timeout: 10000 }).should('be.visible');
    });

    it('TC10 - Melihat detail rekening', () => {
        login();

        cy.intercept('GET', '**/services_proxy/bank/accounts/*').as('accountDetails');

        cy.get('#accountTable tbody tr')
            .first()
            .find('a')
            .click();

        cy.wait('@accountDetails').its('response.statusCode').should('eq', 200);
        cy.contains('Account Details').should('be.visible');
        cy.contains('Balance:').should('be.visible');
    });

    // =========================================================================
    // ORANG 6 (20240801142 - Aidah Ruhiyah Ramadhani): Transaksi (Transfer Dana)
    // =========================================================================

    it('TC11 - Transfer dana antar rekening', () => {
        login();

        cy.intercept('POST', '**/transfer*').as('transferFunds');

        cy.contains('Transfer Funds').click();

        cy.get('#fromAccountId option', { timeout: 10000 })
            .should('have.length.at.least', 2);
        cy.get('#toAccountId option', { timeout: 10000 })
            .should('have.length.at.least', 2);

        cy.get('#fromAccountId option').then(($options) => {
            const fromAccount = $options.eq(0).val();
            const toAccount = $options.eq(1).val();

            cy.get('#amount').clear().type('10');
            cy.get('#fromAccountId').select(fromAccount);
            cy.get('#toAccountId').select(toAccount);

            cy.get('input[value="Transfer"]').click();

            cy.wait('@transferFunds').its('response.statusCode').should('eq', 200);
            cy.contains('Transfer Complete!', { timeout: 10000 })
                .should('be.visible');
            cy.contains('$10.00').should('be.visible');
        });
    });

    it('TC12 - Transfer dana dengan nominal kosong', () => {
        login();

        cy.intercept('POST', '**/transfer*').as('transferEmpty');

        cy.contains('Transfer Funds').click();

        cy.get('#fromAccountId option', { timeout: 10000 })
            .should('have.length.at.least', 1);
        cy.get('#toAccountId option', { timeout: 10000 })
            .should('have.length.at.least', 1);

        cy.get('#amount').clear();
        cy.get('input[value="Transfer"]').click();

        cy.wait('@transferEmpty').its('response.statusCode').should('be.oneOf', [200, 400, 500]);
        cy.get('#showError', { timeout: 10000 }).should('be.visible');
    });

    // =========================================================================
    // BERSAMA / PENUTUP (Seluruh Anggota Kelompok 2): Logout
    // =========================================================================

    it('TC13 - Logout dari akun', () => {
        login();

        cy.intercept('GET', '**/logout.htm*').as('logoutRequest');

        cy.contains('Log Out').click();

        cy.wait('@logoutRequest').its('response.statusCode').should('be.oneOf', [200, 302]);
        cy.get('input[name="username"]').should('be.visible');
        cy.get('input[name="password"]').should('be.visible');
    });

});