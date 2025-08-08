# 🎯 Counter App

An elegant and intuitive counter app designed for effortless counting, smart list management, and seamless sorting — all with a touch of style.

![Counter App Preview](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-cyan?style=for-the-badge&logo=tailwind-css&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-purple?style=for-the-badge&logo=shadcnui&logoColor=white)

## ✨ Features

### 🎮 Core Functionality

- **Counter Control**: Increment and decrement with smooth animations
- **Smart Collection**: Add numbers to your list without duplicates
- **Flexible Sorting**: Switch between ascending and descending order
- **Quick Clear**: Remove all items with a single click
- **Data Persistence**: Your numbers are saved automatically in your browser

### 🎨 Enhanced Experience

- **Visual Feedback**: Min and max values are highlighted with beautiful colors
- **Live Indicators**: Real-time status updates with animated elements
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Mode Ready**: Built with theme switching capabilities
- **Smooth Animations**: Every interaction feels polished and delightful

### 🔧 Technical Excellence

- **Modern Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- **Component Architecture**: Clean, maintainable, and scalable code
- **Performance Optimized**: Fast loading and smooth interactions
- **Accessibility First**: Designed with all users in mind

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/counter-app.git
   cd counter-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the magic! ✨

## 🎯 How to Use

### 1. **Counting Made Simple**

- Click the **+** button to increment the counter
- Click the **−** button to decrement (won't go below 0)
- Watch the beautiful animation as numbers change!

### 2. **Building Your Collection**

- Set your desired number using the counter
- Click **"Add to List"** to add it to your collection
- The app automatically prevents duplicate numbers

### 3. **Managing Your Numbers**

- Use the **"Ascending"** or **"Descending"** buttons to sort your list
- Spot the **minimum** (green) and **maximum** (red) values instantly
- Click the trash icon to clear everything and start fresh

### 4. **Data Persistence**

- Your numbers are automatically saved in your browser
- Close the tab and come back later - your data is still there!
- Perfect for tracking numbers over time

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles and animations
├── components/
│   ├── Counter.tsx           # Counter component with animations
│   └── ListView.tsx          # Number collection and management
└── lib/
    └── db.ts                 # Database utilities (if needed)
```

## 🎨 Design Highlights

### Color Psychology

- **Green accents** for minimum values (growth, positivity)
- **Red accents** for maximum values (attention, importance)
- **Blue gradients** for trust and stability
- **Subtle animations** for engagement without distraction

### User Experience

- **No scrolling required** - everything fits perfectly on screen
- **Large touch targets** for mobile users
- **Clear visual hierarchy** with intuitive interactions
- **Instant feedback** for every action

### Performance Features

- **Optimized animations** using CSS transforms
- **Efficient state management** with React hooks
- **Minimal bundle size** with tree-shaking
- **Fast rendering** with Next.js optimizations

## 🤝 Contributing

We love contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Test thoroughly**
5. **Commit your changes** (`git commit -m 'Add amazing feature'`)
6. **Push to the branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style
- Add comments for complex logic
- Update documentation as needed
- Test your changes on multiple devices

## 📱 Browser Support

| Browser       | Version | Support |
| ------------- | ------- | ------- |
| Chrome        | 90+     | ✅ Full |
| Firefox       | 88+     | ✅ Full |
| Safari        | 14+     | ✅ Full |
| Edge          | 90+     | ✅ Full |
| Mobile Chrome | 90+     | ✅ Full |
| Mobile Safari | 14+     | ✅ Full |

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ for the RAIQA Health Assignment**
_"Simple tools, beautifully crafted, make everyday tasks a joy to perform."_
