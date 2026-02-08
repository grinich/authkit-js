class AuthKitSignOutButton extends HTMLElement {
  connectedCallback() {
    const button = document.createElement('button');
    button.className = 'authkit-signout-btn';
    button.textContent = this.textContent || 'Sign Out';
    button.addEventListener('click', () => {
      window.AuthKit?.signOut();
    });

    this.innerHTML = '';
    this.appendChild(button);
  }
}

customElements.define('authkit-signout-button', AuthKitSignOutButton);

export default AuthKitSignOutButton;
