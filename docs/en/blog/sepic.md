---
title: Dalian University of Technology Software Engineering Diagram Summary
tags:
  - DUT
  - Software Engineering
createTime: 2024/12/29 00:02:59
permalink: /en/blog/2q2u8ip0/
---
Author Linxi!!!!!!
date 20241229
https://github.com/EternityQAQ2/SE_DULT_IMG
### Use Case Diagrams
Chapter 3: Requirements Analysis

Use case specification:
1. Use case name
2. Participating actors
3. Basic event flow
4. Alternative event flow

Drawing:
Ellipses represent use cases, and stick figures represent actors.
#### Include Relationship
Use `<include>` to connect a use case and a base use case. For example, the user maintenance system and the login system can have an include relationship.
This is not a decomposition of a use case.
#### Extend Relationship
Use `<extend>` to connect an extending use case and a base use case. An extending use case is added based on a strong user preference and is optional.
Some extending use cases also need a "note" describing the circumstances in which the use case is extended.
#### Example Problem
Provide a use case model for the following requirements and write the use case specification for "renting a movie disc":
 An audiovisual store plans to develop a software system for selling or renting movie discs to customers.
 The store orders discs from multiple suppliers and stores them by category in the system, with thousands of discs ordered; it can also order discs from suppliers at customers' requests.
 All movie discs are managed using barcodes, and the barcode number uniquely identifies a disc.
 The store can sell or rent movie discs to customers. Barcode scanning supports sales and rentals.
 The store has a membership system, and members receive a predefined discount when purchasing movie discs. Membership cards also use barcodes.
 Members can reserve movie discs online and collect them on a specified date.
 Members can use a flexible search mechanism to find movies they like; if a movie is unavailable, they can request a reservation.

Use UML to draw a use case diagram for the description above. Follow standard notation, paying particular attention to actor–use case and use case–use case relationships.

![alt text](/assets/sepic/13ae4e5e7d5993cf393908e6ff9d8e9b.png)

#### Use Case Specification Diagram

![alt text](/assets/sepic/image.png)

### Activity Diagrams 
Similar to program flowcharts.
Consist of a start, an end, activities, decision nodes, participating actors, and objects.
Swimlane diagrams emerged because drawing actor diagrams was too cumbersome.
#### Symbols

![alt text](/assets/sepic/image-2.png)

#### Swimlane Diagram Symbols

![alt text](/assets/sepic/image-3.png)


### Data Flow Diagrams
Components: sources and sinks, storage (leave the right side of the rectangle open), data processing (circles can be used instead), and data flows.
Data flow diagrams have multiple levels.
Level 0 describes the system and is the coarsest level.
Level 1 divides the system into individual logical units.
Level 2 further divides the logic of each logical unit.

![Ciallo](/assets/sepic/image-4.png)

![alt text](/assets/sepic/image-5.png)


#### Example Problem
>For the bank savings system described below, (1) complete the system's data flow diagrams (including at least levels 0 and 1). The bank savings system works as follows: a clerk enters the deposit or withdrawal slip completed by a depositor into the system. For a deposit, the system records information such as the depositor's name, ID number, address, mobile number, deposit type, deposit date, interest rate, and password (optional), and prints a deposit certificate for the customer. For a withdrawal, if a password was set when the deposit was made, the system first checks the depositor's password. If the password is correct or no password was set at the time of deposit, the system calculates the interest and prints an interest statement for the depositor.

![alt text](/assets/sepic/image-6.png)

### Class Diagrams 
Classes are divided into entity classes, management classes, and boundary classes.
Diagrams describing relationships between classes.
#### Class Relationships
##### Generalization Relationship
Generalization is an inheritance relationship, represented by a hollow triangle.

![alt text](/assets/sepic/image-7.png)

##### Realization Relationship
Implementing an interface constitutes a realization relationship.

![alt text](/assets/sepic/image-8.png)

##### Dependency Relationship

![alt text](/assets/sepic/image-9.png)

Dependency relationship: a connection between classes, indicating that one class depends on the definition of another class. In Java, dependencies generally appear as local variables, method parameters, method return values, or calls to static methods.

##### Association Relationship

![alt text](/assets/sepic/image-10.png)

Association relationship: a connection between classes that allows one class to know another class's attributes and methods (represented by instance variables). If class A depends on an object B **and makes B a member variable of A**, then A and B have an association relationship.

If class A contains type B, A points to B
```java
public Class A{
    private B b;
    A(){};
}
Class B{
    int c;
    B(){};
}
```
**Association Cardinality**

![alt text](/assets/sepic/image-11.png)

##### Aggregation Relationship
Aggregation is a special type of association. It represents a whole–part relationship between two classes. Unlike composition, where the lifecycles are the same, aggregation allows each to have its own lifecycle.

![alt text](/assets/sepic/image-12.png)

Taking Cars and wheel as an example, unlike association, the part points to the whole: Wheel points to Cars.
##### Composition Relationship 
Composition is a special case of association. It requires the object representing the whole in an ordinary aggregation relationship to be responsible for the lifecycle of the objects representing its parts; composition cannot be shared. The object representing the whole must keep its parts alive and, in some cases, is responsible for destroying them. The whole object can pass a part object to another object, which then takes responsibility for that object's lifecycle.

![alt text](/assets/sepic/image-13.png)

#### Example Problem
> Build a class model for the following description and draw an analysis class diagram for the system:
A software company's departments are divided into development departments and management departments, each identified by a unique department name. Each development department can develop multiple software projects, and each management department handles several of the company's routine management tasks. Employees are divided into managers, staff members, and developers. Development departments include managers and developers; management departments include managers and staff members. Each development project can be led by only one manager, but a manager can lead multiple development projects. Each developer can participate in multiple development projects, and each project requires multiple developers.

![alt text](/assets/sepic/image-14.png)

### Sequence Diagrams
Class diagrams describe the overall framework, while sequence diagrams describe relationships between program objects.

Elements in a sequence diagram include objects, lifelines, focuses of control, and messages. Messages represent communication between objects, lifelines represent objects' lifetimes, and a focus of control indicates that an object is performing activities.
**Object**: The object symbol in a sequence diagram is the same as in an object diagram. Placing an object at the top of a sequence diagram means it already exists when the interaction begins. If it is not at the top, the object is created during the interaction.
**Lifeline**: A lifeline is a vertical dashed line representing an object's existence over a period of time in a sequence diagram. A lifeline extends from the bottom center of each object. It is a timeline whose duration depends on how long the interaction lasts.
**Focus of control**: A rectangle on an object's lifeline indicates that the object is active and executing a task. After completing its work, the object is deactivated and becomes idle.
**Message**: A message transfers information from one object to another object or several other objects. Simply put, it is a form of communication between objects or between an object and an actor. A message can be a signal or an operation call; receiving a message is an event. There are two types of messages: a sender sends a signal to a receiver, or a caller invokes an operation on the receiver. Objects collaborate by sending messages to one another.


![alt text](/assets/sepic/image-16.png)

![alt text](/assets/sepic/image-17.png)

### Communication Diagrams
Sequence diagrams emphasize order, while communication diagrams emphasize relationships between classes.

![alt text](/assets/sepic/image-18.png)

### Program Flowcharts
Diagram source: Chapter 7, Detailed Class Design
**Structured**
Program code blocks are connected using only three control structures: sequence, selection, and iteration. Each code block has just one entry and one exit.

![alt text](/assets/sepic/image-20.png)

### Box Diagrams
*A graphical description tool that follows structured programming principles

![alt text](/assets/sepic/image-21.png)

### PAD Problem Analysis Diagrams
Use a diagram with a two-dimensional tree structure to represent program control flow.

![alt text](/assets/sepic/image-22.png)


### Decision Trees and Decision Tables
Decision tables are useful when there are many complex situations.
#### Decision Tables
A decision table consists of four parts: **condition list, condition combinations, action list, and action entries**.
Each condition corresponds to a variable, relationship, or prediction, such as the machine power, operating duration, and maintenance records in the example above;
Condition combinations include every combination of possible values of the conditions. If each condition has two possible values, true and false, then n conditions have 2^n^ combinations;
Actions are the list of procedures or operations to perform, such as sending a machine for external repair or to the factory's maintenance center in the example above;
An action entry maps a condition combination to an action. Together with the condition combination, it forms one column of the decision table, also called a rule.

![alt text](/assets/sepic/image-23.png)

#### Simplifying Decision Tables
Use '-' to indicate that the result does not matter.

![alt text](/assets/sepic/image-34.png)

PS: The union of all **rules** after simplification must equal the union of the **rules** before simplification. That is, partition into equivalence classes.
#### Decision Trees
Analyze from top to bottom.
Each internal node ( internal node) represents a test of an attribute, each edge represents a test result, and a leaf node ( leaf) represents a class ( class) or a class distribution ( class distribution),

![alt text](/assets/sepic/image-26.png)


### State Diagrams
Chapter 7
One unique initial state; multiple final states are allowed
Each state description can contain the following:
1. Name
2. Entry Operations performed upon entering this state
3. Do Activities performed in this state
4. Exit Operations performed upon leaving this state

* A state diagram progresses through state transitions. Each transition must be named.

![alt text](/assets/sepic/image-28.png)

State diagram

![alt text](/assets/sepic/image-27.png)

![alt text](/assets/sepic/image-35.png)
### Program Control Flow Graphs
Graphs used to calculate cyclomatic complexity.
Method:
1. Draw the graph.
2. Start the code at 1, add 1 for each atomic proposition (a<10), and add 1 for every swith case, excluding default.


![alt text](/assets/sepic/f36220d90fba1635cd00a61af560979f_720.jpg)

![alt text](/assets/sepic/df1585580d9e45e41ae309b9e50da26a_720.jpg)


### White-Box Testing Coverage Graphs
Software testing
Similar to program flowcharts, but use circles instead.

![alt text](/assets/sepic/image-29.png)

Coverage graphs are divided into:
1. Statement coverage 
Number of nodes visited in the control flow / total number of nodes.
The goal is to visit every node.

![alt text](/assets/sepic/image-29.png)

2. Branch coverage 
Edges traversed in the control flow / total number of edges.
The goal is to traverse every edge.

![alt text](/assets/sepic/image-30.png)

3. Condition coverage (single)
$$
Condition coverage = \frac{Atomic propositions evaluated as true+Atomic propositions evaluated as false}{2*Number of atomic propositions}
$$

![alt text](/assets/sepic/image-31.png)

4. Multiple-condition coverage (while(i>10&&allow[i]=='0') counts as one line of conditions)
$$
Condition coverage = \frac{Atomic propositions evaluated as true+Atomic propositions evaluated as false}{2*Number of atomic propositions}
$$

![alt text](/assets/sepic/image-32.png)

5. Path coverage
The goal is to cover every path.

MCCabe calculation methods:
1. Edges-nodes+2
2. Start the program at 1, add 1 for each atomic proposition (such as while(i==1)), and count each switch case as one.


### Task Scheduling and Project Network Diagrams

![alt text](/assets/sepic/image-33.png)

![alt text](/assets/sepic/39cb637ff9b7d8322e41d805156d5d87_720-1.png)






Design patterns are divided into 3 categories according to the problems they solve:

## Creational (creational)

As the name suggests, these mainly address how to create objects or classes flexibly. There are **5** in total.
1. Factory Method pattern (Factory Method)

[Design Patterns at a Glance: Factory Method (Factory Method Pattern)]( https://blog.shusheng007.top/archives/factory-method-pattern)

2.  Abstract Factory pattern (Abstract Factory)

[Design Patterns at a Glance: Abstract Factory (Abstract Factory Pattern)]( https://blog.shusheng007.top/archives/abstract-factory-pattern)


3. Builder pattern (Builder)

[Design Patterns at a Glance: Builder (Builder pattern)](https://blog.shusheng007.top/archives/builder-pattern)

4. Singleton pattern (Singleton)

[Design Patterns at a Glance: Singleton (Singleton Pattern)]( https://blog.shusheng007.top/archives/singleton-pattern)

5.  Prototype pattern (Prototype)

[Design Patterns at a Glance: Prototype (Prototype Pattern)](https://blog.shusheng007.top/archives/prototype-pattern)


There is also a Simple Factory pattern. Although it is not among the GOF's 23 design patterns, it is widely used:

[Design Patterns at a Glance: Simple Factory (Simple Factory Pattern)](https://blog.shusheng007.top/archives/simple-factory-pattern)



## Structural (structural)

Structural design patterns mainly combine classes or objects to build flexible, efficient structures. There are **7** in total.

1. Adapter pattern (Adapter)

[Design Patterns at a Glance: Adapter (Adapter Pattern)](https://blog.shusheng007.top/archives/adapter-pattern)

2. Bridge pattern (Bridge)

[Design Patterns at a Glance: Bridge (Bridge Pattern)](https://blog.shusheng007.top/archives/bridge-pattern)

3. Composite pattern (Composite)

[Design Patterns at a Glance: Composite (Composite Pattern)](https://blog.shusheng007.top/archives/composite-pattern)

4. Decorator pattern (Decorator)

[Design Patterns at a Glance: Decorator (Decorator Pattern)](https://blog.shusheng007.top/archives/decorator-pattern)

5. Facade pattern (Facade)

[Design Patterns at a Glance: Facade (Facade Pattern)](https://blog.shusheng007.top/archives/facade-pattern)

6. Flyweight pattern (Flyweight)

[Design Patterns at a Glance: Flyweight (Flyweight Pattern)](https://blog.shusheng007.top/archives/flyweight-pattern)

7. Proxy pattern (Proxy)

[Java Proxies and Dynamic Proxies at a Glance (Proxy Pattern)](https://blog.shusheng007.top/archives/proxy-pattern)

## Behavioral (behavioral)

Behavioral design patterns mainly address communication between classes or objects. There are **11** in total

1. Chain of responsibility pattern (Chain of responsibility)

[Design Patterns at a Glance: Chain of responsibility (Chain of responsibility)](https://blog.shusheng007.top/archives/chain-of-responsibility-pattern)

2. Command pattern (Command)

[Design Patterns at a Glance: Command (Command Pattern)](https://blog.shusheng007.top/archives/command-pattern)

3. Interpreter pattern (Interpreter)

Stay tuned

4. Iterator pattern (Iterator)

[Design Patterns at a Glance: Iterator (Iterator Pattern)](https://blog.shusheng007.top/archives/iterator-pattern)

5. Mediator pattern (Mediator)

Stay tuned

6. Memento pattern (Memento)

[Design Patterns at a Glance: Memento (Memento Pattern)](https://blog.shusheng007.top/archives/memento-pattern)

7. Observer pattern (Observer)

[Design Patterns at a Glance: Observer (Observer Pattern)](https://blog.shusheng007.top/archives/observer-pattern)

8. Strategy pattern (Strategy)

[Design Patterns at a Glance: Strategy (Strategy Pattern)](https://blog.shusheng007.top/archives/strategy-pattern)

9. State pattern (State)

[Design Patterns at a Glance: State (State Pattern)](https://blog.shusheng007.top/archives/state-pattern)

10. Template Method pattern (Template method)

[Design Patterns at a Glance: Template Method (Template Method Pattern)](https://blog.shusheng007.top/archives/template-method-pattern)

11. Visitor pattern (Visitor)

[Design Patterns at a Glance: Visitor (Visitor Pattern)](https://blog.shusheng007.top/archives/visitor-pattern)


1. Abstract Factory
2. Adapter
3. Singleton model
4. Bridge pattern
5. Decorator pattern
6. Observer
7. Strategy pattern
8. State pattern
9. Facade pattern
10. Proxy pattern
11. Composite pattern