class AuthKitSignInButton extends HTMLElement {
  connectedCallback() {
    // Check if JS enhancement is needed
    if (!window.AuthKit) {
      // Fallback: Use form submission to WorkOS
      const clientId =
        this.getAttribute('client-id') ||
        document.querySelector('script[data-client-id]')?.getAttribute('data-client-id');

      if (clientId) {
        const form = document.createElement('form');
        form.action = 'https://api.workos.com/user_management/authorize';
        form.method = 'GET';

        const clientIdInput = document.createElement('input');
        clientIdInput.type = 'hidden';
        clientIdInput.name = 'client_id';
        clientIdInput.value = clientId;

        const redirectInput = document.createElement('input');
        redirectInput.type = 'hidden';
        redirectInput.name = 'redirect_uri';
        redirectInput.value = window.location.origin;

        const responseTypeInput = document.createElement('input');
        responseTypeInput.type = 'hidden';
        responseTypeInput.name = 'response_type';
        responseTypeInput.value = 'code';

        const button = document.createElement('button');
        button.type = 'submit';
        button.className = 'authkit-signin-btn';
        button.textContent = this.textContent || 'Sign In';

        form.appendChild(clientIdInput);
        form.appendChild(redirectInput);
        form.appendChild(responseTypeInput);
        form.appendChild(button);

        this.innerHTML = '';
        this.appendChild(form);
        return;
      }
    }

    // Enhanced: Use PKCE flow
    const button = document.createElement('button');
    button.className = 'authkit-signin-btn';
    button.textContent = this.textContent || 'Sign In';
    button.addEventListener('click', () => {
      window.AuthKit?.signIn();
    });

    this.innerHTML = '';
    this.appendChild(button);
  }
}

customElements.define('authkit-signin-button', AuthKitSignInButton);

export default AuthKitSignInButton;
