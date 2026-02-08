function isValidImageUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

class AuthKitUserMenu extends HTMLElement {
  private isOpen = false;
  private boundHandleAuthChange: () => void;

  constructor() {
    super();
    this.boundHandleAuthChange = () => this.render();
  }

  connectedCallback() {
    this.render();

    // Listen for auth events
    document.addEventListener('authkit:signed-in', this.boundHandleAuthChange);
    document.addEventListener('authkit:signed-out', this.boundHandleAuthChange);
    document.addEventListener('authkit:session-updated', this.boundHandleAuthChange);
  }

  private render() {
    const user = window.AuthKit?.getUser();

    // Clear existing content
    this.innerHTML = '';

    if (!user) {
      return;
    }

    const showAvatar = this.getAttribute('show-avatar') !== 'false';
    const showName = this.getAttribute('show-name') !== 'false';

    // Create container
    const container = document.createElement('div');
    container.className = 'authkit-user-menu';

    // Create trigger button
    const button = document.createElement('button');
    button.className = 'authkit-user-button';
    button.setAttribute('aria-haspopup', 'true');
    button.setAttribute('aria-expanded', String(this.isOpen));

    // Avatar
    if (showAvatar) {
      const avatarDiv = document.createElement('div');
      avatarDiv.className = 'authkit-avatar';

      if (user.profilePictureUrl && isValidImageUrl(user.profilePictureUrl)) {
        const img = document.createElement('img');
        img.src = user.profilePictureUrl;
        img.alt = user.firstName || user.email || 'User avatar';
        avatarDiv.appendChild(img);
      } else {
        const initials = user.firstName
          ? user.firstName[0].toUpperCase() + (user.lastName?.[0]?.toUpperCase() || '')
          : user.email?.[0]?.toUpperCase() || '?';
        avatarDiv.textContent = initials;
      }

      button.appendChild(avatarDiv);
    }

    // Name
    if (showName) {
      const nameSpan = document.createElement('span');
      nameSpan.className = 'authkit-user-name';
      nameSpan.textContent = user.firstName || user.email || '';
      button.appendChild(nameSpan);
    }

    // Toggle dropdown on click
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isOpen = !this.isOpen;
      dropdown.style.display = this.isOpen ? 'block' : 'none';
      button.setAttribute('aria-expanded', String(this.isOpen));

      if (this.isOpen) {
        // Close on outside click
        setTimeout(() => {
          document.addEventListener('click', this.handleOutsideClick);
        }, 0);
      }
    });

    container.appendChild(button);

    // Create dropdown
    const dropdown = document.createElement('div');
    dropdown.className = 'authkit-dropdown';
    dropdown.style.display = this.isOpen ? 'block' : 'none';

    // Email item
    const emailItem = document.createElement('div');
    emailItem.className = 'authkit-dropdown-item authkit-user-email';
    emailItem.textContent = user.email || '';
    dropdown.appendChild(emailItem);

    // Divider
    const divider = document.createElement('div');
    divider.className = 'authkit-dropdown-divider';
    dropdown.appendChild(divider);

    // Sign out button
    const signOutBtn = document.createElement('button');
    signOutBtn.className = 'authkit-dropdown-item authkit-signout-item';
    signOutBtn.textContent = 'Sign Out';
    signOutBtn.addEventListener('click', () => {
      window.AuthKit?.signOut();
    });
    dropdown.appendChild(signOutBtn);

    container.appendChild(dropdown);
    this.appendChild(container);
  }

  private handleOutsideClick = (e: Event) => {
    if (!this.contains(e.target as Node)) {
      this.isOpen = false;
      const dropdown = this.querySelector('.authkit-dropdown') as HTMLElement;
      const button = this.querySelector('.authkit-user-button');
      if (dropdown) dropdown.style.display = 'none';
      if (button) button.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', this.handleOutsideClick);
    }
  };

  disconnectedCallback() {
    document.removeEventListener('click', this.handleOutsideClick);
    document.removeEventListener('authkit:signed-in', this.boundHandleAuthChange);
    document.removeEventListener('authkit:signed-out', this.boundHandleAuthChange);
    document.removeEventListener('authkit:session-updated', this.boundHandleAuthChange);
  }
}

customElements.define('authkit-user-menu', AuthKitUserMenu);

export default AuthKitUserMenu;
