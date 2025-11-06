# Introduction to BPMN for bpmn-server Users

Welcome to the world of BPMN (Business Process Model and Notation)! This guide is tailored to help developers, analysts, and process designers quickly understand how BPMN works — especially when executed using the `bpmn-server`.

---

## 🚀 What is BPMN?

BPMN stands for **Business Process Model and Notation**. It is a graphical language for modeling business processes — the steps, decisions, and flows that define how work gets done.

Think of BPMN as a **flowchart with meaning**:
- Start events represent where the process begins
- Tasks are actions or human interactions
- Gateways make decisions (like if/else)
- End events signify the process is done

---

## 🛠 Why Use BPMN?

- ✅ Shared understanding between developers & business users
- ✅ Visual modeling + executable backend
- ✅ Ideal for approvals, workflows, automation, and orchestration

---

## 🧩 How bpmn-server Uses BPMN

`bpmn-server` loads standard `.bpmn` XML files (modeled in any BPMN tool) and **executes them as live workflows** in Node.js.

### Example:
```xml
<bpmn:userTask id="review" name="Review Document">
  <bpmn:extensionElements>
    <camunda:assignee>\${data.reviewer}</camunda:assignee>
  </bpmn:extensionElements>
</bpmn:userTask>
```

The server interprets this as: "Assign a task to the reviewer from input data."

---

## 📥 Creating Your First Workflow

1. Use a visual modeler like [bpmn.io](https://bpmn.io/demo/)
2. Export the `.bpmn` XML file
3. Load it into `bpmn-server`:
```js
const { engine } = require('bpmn-server');
engine.start('MyProcess', { data: { reviewer: 'alice' } });
```

---

## 🧪 Test & Trace Your Workflow

`bpmn-server` gives you:

- Execution logs
- Current task status
- Resumption from wait states
- Error and escalation handling

---

## 🔗 Learn BPMN

Here are excellent resources:
- [Method & Style BPMN Quick Guide](https://methodandstyle.com/bpmn-quick-guide/)
- [Camunda Learn BPMN](https://camunda.com/learn/bpmn/)
- [bpmn.io Interactive Editor](https://bpmn.io/demo/)
- [Official BPMN 2.0 Spec](https://www.omg.org/spec/BPMN/2.0/)

---

## ✅ Next Steps

- Explore `/docs/examples` to see real-world processes
- Try modifying a workflow and re-running it
- Join the conversation or submit issues on GitHub

Happy automating!
