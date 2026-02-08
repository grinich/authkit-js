# @workos-inc/authkit-components

Framework-agnostic Web Components for AuthKit.js. Works with any framework or vanilla JavaScript.

## Installation

### CDN

```html
<script src="https://cdn.workos.com/authkit.js" data-client-id="client_..."></script>
<script src="https://cdn.workos.com/authkit-components.js"></script>
```

### NPM

```bash
npm install @workos-inc/authkit-components
```

## Usage

### Sign In Button

```html
<authkit-signin-button>Sign In</authkit-signin-button>
```

Progressive enhancement: If JavaScript is disabled or AuthKit isn't loaded, the button falls back to a form submission.

### Sign Out Button

```html
<authkit-signout-button>Sign Out</authkit-signout-button>
```

### User Menu

```html
<!-- Show avatar and name -->
<authkit-user-menu show-avatar="true" show-name="true"></authkit-user-menu>

<!-- Avatar only -->
<authkit-user-menu show-name="false"></authkit-user-menu>
```

## Styling

The components use CSS classes that you can style:

```css
.authkit-signin-btn {
  background: #6363F1;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
}

.authkit-user-button {
  display: flex;
  align-items: center;
  gap: 8px;
}

.authkit-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #E5E7EB;
  display: flex;
  align-items: center;
  justify-content: center;
}

.authkit-dropdown {
  position: absolute;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
  min-width: 200px;
}

.authkit-dropdown-item {
  padding: 8px 16px;
  cursor: pointer;
}

.authkit-dropdown-item:hover {
  background: #F3F4F6;
}
```

## License

MIT
