# Tailwind CSS Integration Guide

## Tổng quan
Dự án đã được tích hợp Tailwind CSS với cấu hình tùy chỉnh phù hợp cho ứng dụng Hotel Booking.

## Cấu hình

### 1. Files cấu hình
- `tailwind.config.js` - Cấu hình chính của Tailwind
- `postcss.config.js` - Cấu hình PostCSS
- `src/assets/css/main.css` - CSS chính với Tailwind directives

### 2. Color Palette tùy chỉnh
```javascript
// Primary colors (Blue theme)
primary: {
  50: '#eff6ff',
  100: '#dbeafe',
  // ... đến 950
}

// Success colors (Green)
success: {
  50: '#f0fdf4',
  // ... đến 950
}

// Warning colors (Yellow/Orange)
warning: {
  50: '#fffbeb',
  // ... đến 950
}

// Danger colors (Red)
danger: {
  50: '#fef2f2',
  // ... đến 950
}
```

## Components đã được tạo

### 1. BaseButton
```vue
<BaseButton 
  variant="primary" 
  size="medium" 
  :loading="false"
  @click="handleClick"
>
  Click me
</BaseButton>
```

**Props:**
- `variant`: primary, secondary, success, danger, warning, info
- `size`: small, medium, large
- `loading`: boolean
- `disabled`: boolean
- `block`: boolean (full width)

### 2. BaseInput
```vue
<BaseInput
  v-model="email"
  label="Email"
  type="email"
  placeholder="Nhập email"
  :required="true"
  help-text="Chúng tôi sẽ không chia sẻ email của bạn"
/>
```

**Props:**
- `modelValue`: v-model value
- `type`: input type
- `label`: label text
- `placeholder`: placeholder text
- `helpText`: help text
- `errorMessage`: error message
- `disabled`: boolean
- `readonly`: boolean
- `required`: boolean
- `size`: small, medium, large
- `icon`: icon class

## Utility Classes

### 1. Button Classes
```css
.btn                    /* Base button */
.btn-primary           /* Primary button */
.btn-secondary         /* Secondary button */
.btn-success           /* Success button */
.btn-danger            /* Danger button */
.btn-warning           /* Warning button */
.btn-outline           /* Outline button */
.btn-outline-primary   /* Primary outline button */

/* Sizes */
.btn-sm                /* Small button */
.btn-lg                /* Large button */
.btn-xl                /* Extra large button */
```

### 2. Form Classes
```css
.form-input            /* Base input */
.form-input-error      /* Error state input */
.form-label            /* Form label */
.form-error            /* Error message */
.form-help             /* Help text */
```

### 3. Card Classes
```css
.card                  /* Base card */
.card-header           /* Card header */
.card-body             /* Card body */
.card-footer           /* Card footer */
```

### 4. Navigation Classes
```css
.nav-link              /* Base nav link */
.nav-link-active       /* Active nav link */
.nav-link-inactive     /* Inactive nav link */
```

### 5. Badge Classes
```css
.badge                 /* Base badge */
.badge-primary         /* Primary badge */
.badge-success         /* Success badge */
.badge-warning         /* Warning badge */
.badge-danger          /* Danger badge */
.badge-gray            /* Gray badge */
```

### 6. Utility Classes
```css
.container-custom      /* Custom container */
.page-header           /* Page header */
.page-title            /* Page title */
.page-subtitle         /* Page subtitle */
.spinner               /* Loading spinner */
.glass                 /* Glass effect */
.gradient-primary      /* Primary gradient */
.gradient-secondary    /* Secondary gradient */
.shadow-glow           /* Glow shadow */
.shadow-glow-success   /* Success glow shadow */
.shadow-glow-danger    /* Danger glow shadow */
```

## Responsive Design

### Breakpoints
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Example
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Responsive grid -->
</div>
```

## Animations

### Custom Animations
```css
.animate-fade-in-up    /* Fade in from bottom */
.animate-fade-in-down  /* Fade in from top */
.animate-slide-in-right /* Slide in from right */
.animate-slide-in-left  /* Slide in from left */
```

### Built-in Animations
```css
.animate-spin          /* Spin animation */
.animate-pulse         /* Pulse animation */
.animate-bounce        /* Bounce animation */
.animate-ping          /* Ping animation */
```

## Layout Components

### 1. AppHeader
- Responsive navigation
- User dropdown menu
- Authentication links
- Mobile-friendly

### 2. AppFooter
- Multi-column layout
- Social media links
- Contact information
- Legal links

### 3. NotFound (404 Page)
- Centered layout
- Call-to-action buttons
- Responsive design

## Best Practices

### 1. Component Structure
```vue
<template>
  <div class="component-wrapper">
    <!-- Use semantic HTML -->
    <header class="component-header">
      <h2 class="component-title">Title</h2>
    </header>
    
    <main class="component-body">
      <!-- Content -->
    </main>
    
    <footer class="component-footer">
      <!-- Actions -->
    </footer>
  </div>
</template>
```

### 2. Class Organization
```vue
<!-- Group related classes -->
<div class="flex items-center justify-between space-x-4">
  <!-- Layout classes first -->
  <!-- Spacing classes -->
  <!-- Other utilities -->
</div>
```

### 3. Responsive Design
```vue
<!-- Mobile-first approach -->
<div class="w-full md:w-1/2 lg:w-1/3">
  <!-- Start with mobile, then add larger breakpoints -->
</div>
```

### 4. State Management
```vue
<!-- Use conditional classes -->
<button 
  :class="[
    'btn',
    isActive ? 'btn-primary' : 'btn-secondary',
    isLoading ? 'opacity-50 cursor-not-allowed' : ''
  ]"
>
  Button
</button>
```

## Performance Tips

### 1. Purge CSS
Tailwind tự động loại bỏ các class không sử dụng trong production build.

### 2. Component Reusability
Sử dụng các component đã tạo sẵn thay vì viết lại CSS.

### 3. Custom CSS
Chỉ thêm custom CSS khi thực sự cần thiết, ưu tiên sử dụng Tailwind utilities.

## Development Workflow

### 1. Tạo component mới
1. Tạo file component trong thư mục phù hợp
2. Sử dụng Tailwind classes
3. Test responsive design
4. Add to component library

### 2. Styling guidelines
1. Sử dụng utility classes trước
2. Tạo custom component classes nếu cần
3. Đảm bảo accessibility
4. Test trên nhiều devices

### 3. Debugging
- Sử dụng browser dev tools
- Kiểm tra class conflicts
- Verify responsive behavior
- Test color contrast

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com/)
- [Headless UI](https://headlessui.com/) - Unstyled components
- [Heroicons](https://heroicons.com/) - SVG icons

## Examples

Xem file `src/views/dashboard/index.vue` để có ví dụ đầy đủ về cách sử dụng Tailwind CSS trong dự án.
