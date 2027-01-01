# 💡 My Code Notes

### Share Code. Help Friends. Learn Together.

My Code Notes is a simple web application built to make sharing code between different computers easier, especially during college lab sessions.

## 📌 The Problem

During college lab sessions, students often need to share programs and code with their classmates using different computers.

Usually, this involves:
- Logging into personal WhatsApp or email accounts on shared computers.
- Sending files or copying code through external applications.
- Spending unnecessary time transferring code.
- Facing privacy concerns when accessing personal accounts on lab systems.

This creates inconvenience when students want to help friends, exchange programs or work together during practical sessions.

## 💡 The Solution

**My Code Notes** provides a simple way to save and share code using a unique link.

Instead of logging into WhatsApp or email, students can save their code under a short name and access it from another computer through a link.

The main idea is to encourage peer-to-peer learning, collaboration and knowledge sharing among students.



https://github.com/user-attachments/assets/6bbf902f-9402-46b9-809c-cbe253b7e426



## ⚙️ How It Works

Using My Code Notes is simple:

**Step 1 – Save Your Code**

Open the website and enter your code or content in the provided text area.

**Step 2 – Give It a Name**

Choose a short and memorable name for your saved content.

**Step 3 – Generate a Shareable Link**

Save the content and get a unique link that can be shared with your classmates.

**Step 4 – Open It on Another Computer**

Open the generated link on another computer to access the saved content.

**Step 5 – Copy and Use**

Copy the shared content with a single click and use it during your lab session.

**Step 6 – Protect Your Content**

Editing and deleting operations are protected by a passcode to prevent unauthorised changes.

## 🔄 How the Website Works Behind the Scenes

The application uses a serverless architecture.

1. The user enters content through the website interface.
2. JavaScript handles user interactions and communicates with the backend.
3. Cloudflare Workers processes the requests.
4. Workers KV stores the saved content in cloud storage.
5. When someone opens a shared link, the application retrieves the corresponding content from Workers KV.
6. The content is displayed on the website, allowing the user to copy it.

This allows students to access their shared content from different computers without transferring files manually.

## 🚀 Key Features

- **Save Content:** Store code and text under a short name.
- **Easy Sharing:** Access saved content from different computers using a link.
- **One-Click Copy:** Copy content instantly.
- **Passcode Protection:** Protect editing and deleting operations.
- **Simple Interface:** Easy to use without unnecessary steps.

## 🛠️ Technologies Used

- **JavaScript** – Frontend functionality and application logic.
- **Cloudflare Workers** – Serverless backend.
- **Cloudflare Workers KV** – Cloud-based data storage.
- **AI Assistant** – Used as a development aid for understanding and improving parts of the implementation.

## 🤝 How It Helps Students

- Makes sharing programs during lab sessions easier.
- Reduces the need to log into personal accounts on shared computers.
- Helps friends exchange programs and ideas.
- Encourages peer-to-peer learning.
- Makes collaborative learning more convenient.

## 🔮 Future Improvements

- QR code-based sharing.
- Group workspaces for classmates.
- Code version history.
- Comments and suggestions.
- Content categorisation.
- Automatic link expiration.

## 👨‍💻 Project Information

| Details | Description |
|---|---|
| Project Name | My Code Notes |
| Category | Web Development |
| Purpose | Easy Code Sharing |
| Backend | Cloudflare Workers |
| Storage | Cloudflare Workers KV |
| Language | JavaScript |

## 📜 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

---

### Share Code. Help Friends. Learn Together. 🚀
