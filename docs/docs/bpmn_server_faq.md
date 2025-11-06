# BPMN-Server Designer FAQ

A curated list of frequently asked questions for BPMN designers working with the [bpmn-server](https://bpmn-server.github.io) engine.

---

## 1. How do I trigger a process from code?


You can trigger a process from your code by invoking the process through an API. Here is an example of how you can do this:

```ts
    const api = new BPMNAPI(new BPMNServer(configuration,new Logger({ toConsole: false}),{cron:false}));
let response=await api.engine.start('Leave Request',{type:'Vacation'},SystemUser);

let instanceId=response.instance.id;

console.log('Invoking Buy');

response = await api.engine.invoke({instanceId , elementId: 'task_Buy' },
    { model: 'Thunderbird', needsRepairs: false, needsCleaning: false },SystemUser);
```

In this code, the `BPMNAPI` is used to start a process and then invoke a task within that process. The `SystemUser` is used to define the user that is invoking the process and task. In real applications, you would get the `userName` and `userGroups` from your application's User Access 
[Reference: "./docs\invokation.md##-invoking-workflow-scenarios-##-invoking-proccess-through-api"].

## 2. How can I assign tasks to specific users or roles?

Use a `userTask` with an assignee from process data:

```xml
<bpmn:userTask id="task1" name="Review">
  <bpmn:extensionElements>
    <camunda:assignee>\${data.reviewer}</camunda:assignee>
  </bpmn:extensionElements>
</bpmn:userTask>
```

---

## 3. How do I implement parallel approvals (multi-instance)?

Use `multiInstanceLoopCharacteristics`:

```xml
<bpmn:userTask id="approveTask" name="Department Approval">
  <bpmn:multiInstanceLoopCharacteristics isSequential="false">
    <bpmn:loopCardinality>data.departments.length</bpmn:loopCardinality>
  </bpmn:multiInstanceLoopCharacteristics>
</bpmn:userTask>
```

---

## 4. Can I call a subprocess or reusable workflow?

Yes, with a `callActivity`:

```xml
<bpmn:callActivity calledElement="subProcessId" />
```

---

## 5. How do I raise an error or escalation from a script task?

Return an object that describes the BPMN error or escalation when the task finishes. The engine inspects the returned value and routes the token accordingly:

```js
// inside a Script Task
return { bpmnError: 'validationFailed' };

// inside a Service Task delegate
return { escalation: 'NotifyAdmin', payload: { user: 'admin' } };
```

Both script and service tasks go through the same handler (`ScriptHandler`/`ServiceTask`), so the presence of a `bpmnError` or `escalation` key will call `token.processError` or `token.processEscalation` on your behalf.

---

## 6. Can I persist data or log custom metadata?

Yes. Script tasks run with `this` bound to the waiting item, so you can update `this.data` directly, and service tasks receive the current execution context:

```js
// Script Task
this.data.step = 'approved';
this.token.log('Custom note');

// Service Task delegate signature: async (input, context)
context.item.data.auditTrail = [...(context.item.data.auditTrail ?? []), {
  at: new Date().toISOString(),
  action: 'approved'
}];
context.item.token.log('Persisted approval metadata');
```

Changes to `item.data` are persisted by the engine when the task completes, and anything sent to the injected `Logger` is available through the configured log sink.

---

## 7. How can I run BPMN tests or simulate scenarios?

Use test automation:

```js
engine.start('TestProcess').then(instance => {
  assert(instance.data.result === 'OK');
});
```

---

## 8. How do I handle timeouts or delays?

Use a Timer Event:

```xml
<bpmn:intermediateCatchEvent id="wait1">
  <bpmn:timerEventDefinition>
    <bpmn:timeDuration>PT30S</bpmn:timeDuration>
  </bpmn:timerEventDefinition>
</bpmn:intermediateCatchEvent>
```

---

## 9. What happens if the server crashes or restarts?

- Processes auto-resume from the database
- Engine supports fail-safe recovery

---

## 10. Can I define custom service tasks (API, DB, Email)?

Yes. Implement the methods that the engine asks for through your app delegate. You can either return a dedicated service provider or fall back to `serviceCalled` when no direct implementation is found:

```ts
import { DefaultAppDelegate } from 'bpmn-server';

class AppDelegate extends DefaultAppDelegate {
  async getServicesProvider() {
    return {
      SendEmail: async (input, context) => {
        await EmailService.send(input);
        return { deliveredAt: new Date().toISOString() };
      }
    };
  }

  async serviceCalled(input, context, item) {
    context.logger.warn(`Unhandled service for ${item.elementId}`);
    return input;
  }
}
```

Wire the delegate up through `configuration.appDelegate` so the engine can obtain it when a service task runs.

---

## 11. Is versioning supported?

Yes, you can deploy and run multiple versions of a process.

---

## 12. How do I trace or debug a process?

Enable the bundled logger and listen for engine events:

```ts
import { BPMNServer, Logger } from 'bpmn-server';

const logger = new Logger({ toConsole: true });
const server = new BPMNServer(configuration, logger);

server.listener.on('wait', ({ item }) => {
  logger.info(`Waiting at ${item.elementId} for instance ${item.instance.id}`);
});
```

You can also attach a logger callback (`new Logger({ callback: ... })`) and inspect the stored instance/item records through `api.data.findInstances(...)`.

---

## 13. Can I pause/resume a process manually?

Yes, processes pause at `wait` states. Resume by supplying a query that locates the waiting item (instance id, element id, or other fields) together with the payload:

```ts
await engine.invoke({ instanceId, elementId: 'UserTask_Approve' }, { approved: true });
```

---
