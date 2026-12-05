---
title: Dalian University of Technology Artificial Intelligence Course Summary
tags:
  - DUT
  - Artificial Intelligence
createTime: 2025/12/20 23:28:32
permalink: /en/blog/l1cc2ze3/
---
# Before We Begin

This document is compiled from the instructor's summary slides. I take no responsibility for missing topics, errors, or other issues
Read more slides, work through more questions, and ask search engines more often

# Summary of Artificial Intelligence Fundamentals

![alt text](/assets/artificialintelligence_dut/image.png)

&nbsp;

## Overview of Artificial Intelligence (Multiple-Choice Questions)

### Turing Test

The Turing test measures a hypothetical intelligent machine's performance against human performance and is the best and only criterion for evaluating intelligent behavior.

![alt text](/assets/artificialintelligence_dut/image-1.png)

It provides an objective concept of intelligence: whether behavior is that of an intelligent agent is determined by responses to a series of specific questions
By making the interrogator focus only on the content of the answers, it removes the bias favoring biological organisms

### Research Approaches

Symbolism: also called logicism, the psychological school, or the computer school; an AI school based on the physical symbol system hypothesis and the principle of bounded rationality
Connectionism: also called the bionic school or the physiological school; an AI school based on neural networks, their connection mechanisms, and learning algorithms
Behaviorism: also called evolutionism or the cybernetic school; an AI school based on cybernetics and "action–perception" control systems

## Knowledge Representation

![alt text](/assets/artificialintelligence_dut/image-2.png)
![alt text](/assets/artificialintelligence_dut/image-6.png)

### Predicate Logic and Production Representation

#### Function Symbols and Predicate Symbols

Gao Yang is a student in the computer science department, but he does not like programming.
• Solution: Define the predicates as follows:
• Computer(x): x is a student in the computer science department
• Like(x,y): x likes y
• Computer(gaoyang)$\wedge $¬like(gaoyang, programing)

#### Production Representation

Usually used to represent knowledge involving causal relationships
Basic form: P→Q  or IF P THEN  Q
P is the premise, specifying the conditions under which the production is applicable;
Q is a set of conclusions or operations, specifying the conclusions to draw or operations to perform when the conditions given by premise P are satisfied.

#### Differences Between Productions and Implications in Predicate Logic

The basic form of a production is the same as that of an implication in predicate logic. However, they differ in certain ways

1. Implications can represent only precise knowledge.
2. Productions can represent both precise and imprecise knowledge. This is because, in a system that uses productions to represent knowledge, the match between a fact and a rule's preconditions can be imprecise

### Semantic Networks

A semantic network is a directed graph that represents knowledge through concepts and their semantic connections (or semantic relationships); nodes and arcs must be labeled
![alt text](/assets/artificialintelligence_dut/image-3.png)

The nodes of the directed graph represent various things, concepts, situations, attributes, states, events, actions, and so on
Node labels distinguish the different objects represented by the nodes. Each node can have multiple attributes characterizing the object it represents
A node can also be a semantic subnetwork

Arcs are directed and labeled. Their direction represents the primary–secondary relationship between nodes and cannot be reversed arbitrarily.
Labels represent various semantic connections, specifying a particular semantic relationship between the nodes they connect.

Structurally, a semantic network consists of basic semantic units.
The most basic semantic unit is called a semantic primitive and can be represented by the following triple: (node 1, arc, node 2)

![alt text](/assets/artificialintelligence_dut/image-4.png)

&nbsp;

### Knowledge Graphs

Consist of a directed graph (directed graph)
Used to describe real-world entities and the relationships between them
![alt text](/assets/artificialintelligence_dut/image-5.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-7.png)

&nbsp;

## Deterministic Reasoning

### Classification

![alt text](/assets/artificialintelligence_dut/image-8.png)
![alt text](/assets/artificialintelligence_dut/image-9.png)

&nbsp;

### Inductive Reasoning

![alt text](/assets/artificialintelligence_dut/image-10.png)
Depending on the methods used, inductive reasoning includes enumerative, analogical, statistical, and differential induction

Enumerative induction: if a finite, countable number of specific members of a category are known to have a certain property, one can infer that all members of that category have the property
Analogical induction: a form of inductive reasoning that infers that two objects or categories share other identical or similar properties on the basis that many of their properties are identical or similar.

### Differences Between Deductive and Inductive Reasoning

Deductive reasoning: solving a specific problem or proving a conclusion through deduction, given general knowledge within a known domain
The conclusion is already implied by the premises of the general knowledge. Deductive reasoning merely reveals existing facts, so it cannot generate new knowledge

The conclusions reached through inductive reasoning are not contained in its premises
This process of deriving general knowledge from individual things or phenomena generates new knowledge

### Other Types of Reasoning

#### Default Reasoning

![alt text](/assets/artificialintelligence_dut/image-11.png)

#### (Non-)Monotonic Reasoning

![alt text](/assets/artificialintelligence_dut/image-12.png)

#### (Un)Certain Reasoning

![alt text](/assets/artificialintelligence_dut/image-13.png)
![alt text](/assets/artificialintelligence_dut/image-14.png)

#### (Non-)Heuristic Reasoning

![alt text](/assets/artificialintelligence_dut/image-15.png)
![alt text](/assets/artificialintelligence_dut/image-16.png)

&nbsp;

&nbsp;

### Reasoning Control Strategies

Reasoning control strategies mainly include reasoning direction, search strategies, conflict resolution strategies, solution strategies, and restriction strategies

#### Reasoning Direction

Forward reasoning (data-driven reasoning, forward chaining, pattern-guided reasoning, and antecedent reasoning): starting from an initial state and applying rules to reach a goal state.

Backward reasoning (goal-driven reasoning, backward chaining, goal-guided reasoning, and consequent reasoning): reasoning that starts from a hypothetical goal.

Mixed reasoning: the known facts are insufficient. First use forward reasoning to find knowledge whose application conditions cannot be fully matched, take the conclusions derivable from this knowledge as hypotheses, and then reason backward for each hypothesis. Forward then backward, or backward then forward

Bidirectional reasoning: forward and backward reasoning proceed simultaneously and "meet" at some step in the reasoning process. An intermediate conclusion from forward reasoning is exactly the evidence currently required by backward reasoning

#### Other

![alt text](/assets/artificialintelligence_dut/image-17.png)

&nbsp;

### Natural Deductive Reasoning

Natural deductive reasoning: the process of starting with a set of facts known to be true and directly applying the inference rules of classical logic to derive conclusions

The most basic rules of natural deductive reasoning are syllogistic rules, including:
$$
Modus ponens P,  P→Q ⇒Q
Modus tollens ﹁ Q,  P→Q ⇒﹁ P
Hypothetical syllogism P→Q,  Q→R ⇒P→R
$$

Two types of errors:
Affirming the consequent: when P→Q is true, trying to infer that the antecedent P is true by affirming that the consequent Q is true is not permitted
Denying the antecedent: when P→Q is true, trying to infer that the consequent Q is false by denying the antecedent P is also not permitted

Advantages: the theorem-proving process is natural and easy to understand, and many inference rules are available
Disadvantages: knowledge explosion can easily occur. Intermediate conclusions generally increase exponentially during reasoning, making reasoning about complex problems difficult or even infeasible

#### Example Problems

![alt text](/assets/artificialintelligence_dut/image-18.png)
![alt text](/assets/artificialintelligence_dut/image-19.png)
![alt text](/assets/artificialintelligence_dut/image-20.png)

&nbsp;

### Resolution-Based Deductive Reasoning

Resolution-based deductive reasoning is a machine reasoning technique based on Robinson's (Robinson) resolution principle
Robinson's resolution principle, also called the elimination principle, is a logic-based "proof by contradiction" proposed by Robinson in 1965 on the basis of Herbrand's (Herbrand) theory

The essence of theorem proving is to prove that P→Q is a tautology for premise P and conclusion Q.
Proving P→Q to be a tautology means proving that it is true over every nonempty domain of individuals. This is extremely difficult, or even infeasible.

![alt text](/assets/artificialintelligence_dut/image-21.png)

&nbsp;

## Substitution and Unification

### Substitution

#### Definition

Substitution can be understood simply as replacing variables with substitution terms in a predicate formula
![alt text](/assets/artificialintelligence_dut/image-22.png)

&nbsp;

#### Properties

$$
(1) The empty substitution \varepsilon is both a left and a right identity: for any substitution \theta ,  we always have \varepsilon ο \theta ＝ \theta ο \varepsilon ＝ \theta \\
(2) For any expression E, E(\theta ο \lambda )＝(E \theta ) \lambda always holds.\\
(3) If E \theta ＝E \lambda holds for every expression E, then \theta ＝\lambda .\\
(4) For any substitutions \theta，\lambda，\mu , (\theta ο\lambda)ο\mu= \theta ο(\lambda ο\mu) always holds; that is, substitution composition is associative.\\
(5) Let A and B be sets of expressions; then (A\bigcup B)\theta = A\theta \bigcup B\theta\\
Note: Substitution composition is not commutative.
$$

#### Substitution Multiplication

![alt text](/assets/artificialintelligence_dut/image-23.png)
![alt text](/assets/artificialintelligence_dut/image-24.png)

&nbsp;

### Unification

Unification can be understood as finding substitutions of terms for variables that make two predicate formulas identical
![alt text](/assets/artificialintelligence_dut/image-25.png)

&nbsp;

#### Most General Unifier (MGU, Most General Unifier)

Let σ be a unifier of a formula set F. If, for every unifier θ of F, there exists a substitution λ such that θ = σ ° λ, then σ is called a most general unifier (MGU).
The most general unifier of a formula set is unique

#### Difference Set

The difference set (difference set) of a nonempty set W of expressions is the set of subexpressions obtained as follows:
(1) Find the first symbol position (from the left) at which the corresponding symbols in all expressions of W are not all identical.
(2) In each expression of W, extract the subexpression occupying that symbol position. The set of these subexpressions is the difference set D of W

![alt text](/assets/artificialintelligence_dut/image-26.png)

&nbsp;

#### Computing the MGU

![alt text](/assets/artificialintelligence_dut/image-27.png)
![alt text](/assets/artificialintelligence_dut/image-28.png)

&nbsp;

### Robinson's Resolution Principle

#### Clauses and Clause Sets

Atomic predicate formulas and their negations are collectively called **literals**
For example, P(x), Q(x), ﹁ P(x), and ﹁ Q(x) are all literals

Any disjunction of literals is called a **clause**
P(x)∨Q(x) and P(x，f(x))∨Q(x，g(x)) are both clauses

A clause containing no literals is called an **empty clause**
Since the empty clause contains no literals, no interpretation can satisfy it; therefore, it is always false and unsatisfiable.
The empty clause is generally denoted by □ or NIL

A set consisting of clauses or empty clauses is called a **clause set**

#### Two Key Points

First, clauses within a clause set have a conjunctive relationship
If even one clause in the set is unsatisfiable, the entire clause set is unsatisfiable

Second, the empty clause is unsatisfiable
If a clause set contains the empty clause, that clause set must be unsatisfiable.

#### Basic Idea

First negate the conclusion of the problem to be proved and add it to the clause set, obtaining an expanded clause set S'.
Then try to determine whether S' contains the empty clause,
– If it does, S' is unsatisfiable;
– If it does not, continue using resolution, selecting suitable clauses from the set and resolving them until the empty clause is derived or no further resolution is possible

Robinson's resolution principle includes:
– The resolution principle for propositional logic
– The resolution principle for predicate logic

#### Resolution in Propositional Logic (Difficult Topic)

If P is an atomic predicate formula, P and ﹁P are called complementary literals

$$
Let C_1 and C_2 be any two clauses in the clause set,\\
• If literal L_1 in C_1 and literal L_2 in C_2 are complementary,\\
• Eliminate L_1 and L_2 from C_1 and C_2 respectively,\\
• And form a new clause C_{12} by taking the disjunction of the remaining parts of C_1 and C_2,\\
• This process is called resolution,\\
• C_{12} is called the resolvent of C_1 and C_2, and C_1 and C_2 are called the parent clauses of C_{12}.\\
$$

![alt text](/assets/artificialintelligence_dut/image-29.png)

&nbsp;

#### Resolution in Predicate Logic (Difficult Topic)

![alt text](/assets/artificialintelligence_dut/image-30.png)

![alt text](/assets/artificialintelligence_dut/image-31.png)
![alt text](/assets/artificialintelligence_dut/image-32.png)
![alt text](/assets/artificialintelligence_dut/image-33.png)

![alt text](/assets/artificialintelligence_dut/image-34.png)
![alt text](/assets/artificialintelligence_dut/image-35.png)
![alt text](/assets/artificialintelligence_dut/image-36.png)

![alt text](/assets/artificialintelligence_dut/image-37.png)
![alt text](/assets/artificialintelligence_dut/image-38.png)

![alt text](/assets/artificialintelligence_dut/image-39.png)
![alt text](/assets/artificialintelligence_dut/image-40.png)
![alt text](/assets/artificialintelligence_dut/image-41.png)

&nbsp;

&nbsp;

## Search

### Heuristic Search

Heuristic search: general graph search in which heuristic knowledge guides the ordering of the OPEN list:
– Global ordering—sort all nodes in the OPEN list so that the most promising node is
at the head of the list. Examples: • Algorithm A, algorithm A*
– Local ordering—sort only newly expanded child nodes, allowing the most
promising of these new nodes to be examined and expanded first. Example: hill climbing (an improvement on depth-first search)

### Heuristic Search Algorithm A

Evaluation function f(n)=g(n)+h(n)
h(n): estimated minimum path cost from n to ng;
The value of h(n): calculated using heuristic knowledge;
h(n) is called the heuristic function (understand its meaning!)
![alt text](/assets/artificialintelligence_dut/image-42.png)
![alt text](/assets/artificialintelligence_dut/image-43.png)

&nbsp;

### Admissibility

Definition: when a solution path exists from the initial state node to the goal state node, if a search method always finds the shortest (least-cost) solution path, the search algorithm in that state space is called admissible, also known as optimal.
For example: breadth-first search is admissible, but its search efficiency is low

Admissibility of algorithm A—define f*(n)=g*(n)+h*(n)
– n: a node on the shortest solution path in search graph G;
– f*(n): the cost of the shortest solution path from s through node n to ng;
– g*(n): the cost of the first part of this path (from s to n);
– h*(n): the cost of the latter part of this path (from n to ng)
![alt text](/assets/artificialintelligence_dut/image-44.png)

&nbsp;

### Algorithm A*

Definition of algorithm A*:
– 1. In algorithm A, require h(n)≤h*(n);
– 2. Algorithm A with this restriction is algorithm A*.

Algorithm A* is **admissible**, meaning it always finds the shortest solution path

![alt text](/assets/artificialintelligence_dut/image-45.png)
![alt text](/assets/artificialintelligence_dut/image-46.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-47.png)

#### Exercises

![alt text](/assets/artificialintelligence_dut/image-48.png)
![alt text](/assets/artificialintelligence_dut/image-49.png)

![alt text](/assets/artificialintelligence_dut/image-50.png)
![alt text](/assets/artificialintelligence_dut/image-51.png)
![alt text](/assets/artificialintelligence_dut/image-52.png)
![alt text](/assets/artificialintelligence_dut/image-53.png)

&nbsp;

&nbsp;

### Iterative Deepening A* Algorithm IDA*

![alt text](/assets/artificialintelligence_dut/image-54.png)
![alt text](/assets/artificialintelligence_dut/image-55.png)
![alt text](/assets/artificialintelligence_dut/image-56.png)

&nbsp;

### Hill Climbing and Backtracking Strategies

#### Hill Climbing

![alt text](/assets/artificialintelligence_dut/image-57.png)
![alt text](/assets/artificialintelligence_dut/image-58.png)
Very effective and simple for problems with a single extremum
Unable to handle problems with multiple extrema—it may climb a lower peak by mistake and fail to reach the highest peak.
Does not store history: unable to recover from mistakes or incorrect paths
A locally greedy optimization algorithm

&nbsp;

#### Backtracking Strategy

Overcome the difficulties of hill climbing: save the child nodes generated at each expansion and arrange them in ascending order of h(n).
This is equivalent to remembering the forks encountered while climbing a hill
– When a path search fails, backtrack (step backward) and search along another path

![alt text](/assets/artificialintelligence_dut/image-60.png)
![alt text](/assets/artificialintelligence_dut/image-59.png)

&nbsp;

## Games

### Game Trees

![alt text](/assets/artificialintelligence_dut/image-61.png)
![alt text](/assets/artificialintelligence_dut/image-62.png)

&nbsp;

### Minimax Procedure

![alt text](/assets/artificialintelligence_dut/image-63.png)
![alt text](/assets/artificialintelligence_dut/image-64.png)

&nbsp;

### α-β Procedure

![alt text](/assets/artificialintelligence_dut/image-65.png)
![alt text](/assets/artificialintelligence_dut/image-66.png)
![alt text](/assets/artificialintelligence_dut/image-67.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-68.png)
At the same search depth:
– The move obtained using the α-β procedure always matches the result of the simple MaxMini procedure
– Difference: the α-β procedure usually finds a desirable move with far less searching.

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-69.png)
![alt text](/assets/artificialintelligence_dut/image-70.png)

&nbsp;

## Deep Learning

![alt text](/assets/artificialintelligence_dut/image-71.png)

### Perceptrons

#### Single-Layer Perceptron

![alt text](/assets/artificialintelligence_dut/image-72.png)

&nbsp;

#### Perceptron Learning Algorithm

Based on iteration, this learning algorithm usually uses an error-correction learning rule.
The bias can be added to the weight vector as the first component of the neuron's synaptic weight vector
The input vector and weight vector can be written respectively as follows: $X(n) = [ +1,x_1(n),x_2(n),...,x_m(n)]^T $
Setting the expression above to zero gives the discriminant hyperplane of a single-layer perceptron in dimensional space $w(n)=[b(n),w_1(n),w_2(n),...,w_m(n)]^T$

Step 1: Set the variables and parameters.
Step 2: Initialize
Step 3: Input a set of samples and provide its desired output.
Step 4: Calculate the actual output:
Step 5: Find the difference between the desired and actual outputs
![alt text](/assets/artificialintelligence_dut/image-73.png)
![alt text](/assets/artificialintelligence_dut/image-74.png)

&nbsp;

### Building a Model

#### Activation Functions

![alt text](/assets/artificialintelligence_dut/image-75.png)
![alt text](/assets/artificialintelligence_dut/image-76.png)
The commonly used ones are only Sigmoid, Tanh, and Relu; just remember their respective ranges (roughly)

&nbsp;

#### Feedforward Neural Networks

A feedforward neural network (Feedforward Neural Network) is a typical deep learning model.
It has the following characteristics:
– Input nodes perform no computation; they only represent the values of the input vector's elements
– Each neuron connects only to neurons in the preceding layer, receives the preceding layer's output, and sends its output to the next layer. It uses a unidirectional multilayer structure; there is no feedback anywhere in the network, and signals propagate in one direction from the input layer to the output layer. It can be represented by a directed acyclic graph.
![alt text](/assets/artificialintelligence_dut/image-83.png)
![alt text](/assets/artificialintelligence_dut/image-77.png)
![alt text](/assets/artificialintelligence_dut/image-78.png)
![alt text](/assets/artificialintelligence_dut/image-79.png)
![alt text](/assets/artificialintelligence_dut/image-80.png)

&nbsp;

&nbsp;

#### Softmax Function

![alt text](/assets/artificialintelligence_dut/image-81.png)

&nbsp;

#### Output Layer

The softmax function is commonly used as the output layer's activation function: easy to understand and calculate
Generally used for multiclass classification problems
![alt text](/assets/artificialintelligence_dut/image-82.png)

&nbsp;

### Loss Functions

A loss function (loss function), also called a cost function (cost function), calculates the error between a model's predicted values and the true values
Common loss functions: squared loss and cross-entropy loss
Good parameters make the loss across all training data as small as possible
![alt text](/assets/artificialintelligence_dut/image-85.png)
![alt text](/assets/artificialintelligence_dut/image-84.png)

&nbsp;

### Parameter Learning

#### Gradient Descent

The gradient descent algorithm is a method for minimizing the loss function.
![alt text](/assets/artificialintelligence_dut/image-86.png)
![alt text](/assets/artificialintelligence_dut/image-87.png)

&nbsp;

#### Backpropagation Algorithm (BP Algorithm)

The BP algorithm propagates output-layer errors backward to the hidden layers to update parameters
Errors are passed from back to front and distributed among all units in each layer, yielding the error produced by each unit. Each unit then takes responsibility for its share of the error and adjusts its parameters accordingly.
![alt text](/assets/artificialintelligence_dut/image-88.png)
![alt text](/assets/artificialintelligence_dut/image-89.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-90.png)

&nbsp;

### CNN

![alt text](/assets/artificialintelligence_dut/image-96.png)
![alt text](/assets/artificialintelligence_dut/image-98.png)
![alt text](/assets/artificialintelligence_dut/image-97.png)

&nbsp;

#### Convolution

Convolution extracts image features
![alt text](/assets/artificialintelligence_dut/image-91.png)
![alt text](/assets/artificialintelligence_dut/image-92.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-93.png)
![alt text](/assets/artificialintelligence_dut/image-94.png)
![alt text](/assets/artificialintelligence_dut/image-95.png)

&nbsp;

![alt text](/assets/artificialintelligence_dut/image-101.png)
![alt text](/assets/artificialintelligence_dut/image-102.png)
![alt text](/assets/artificialintelligence_dut/image-99.png)
![alt text](/assets/artificialintelligence_dut/image-100.png)

&nbsp;

#### Pooling

1. Downsampling reduces dimensionality and removes redundant information
2. Introduces nonlinearity and can prevent overfitting to some extent
3. Can achieve feature invariance
![alt text](/assets/artificialintelligence_dut/image-103.png)
![alt text](/assets/artificialintelligence_dut/image-104.png)

&nbsp;

#### History of CNN Development

![alt text](/assets/artificialintelligence_dut/image-108.png)

&nbsp;

#### Exercises

![alt text](/assets/artificialintelligence_dut/image-106.png)
![alt text](/assets/artificialintelligence_dut/image-109.png)
![alt text](/assets/artificialintelligence_dut/image-110.png)
![alt text](/assets/artificialintelligence_dut/image-111.png)
![alt text](/assets/artificialintelligence_dut/image-112.png)
![alt text](/assets/artificialintelligence_dut/image-105.png)
![alt text](/assets/artificialintelligence_dut/image-113.png)
![alt text](/assets/artificialintelligence_dut/image-114.png)

&nbsp;

&nbsp;

### Recurrent Neural Networks

Variable-length inputs: images of different sizes, videos of different durations, sentences of different lengths, and conversations with different sequence lengths
Interdependence: videos consist of consecutive images, word meanings depend on context, and sentiment depends on context

#### RNN

##### Basics

![alt text](/assets/artificialintelligence_dut/image-115.png)
![alt text](/assets/artificialintelligence_dut/image-116.png)
![alt text](/assets/artificialintelligence_dut/image-117.png)

&nbsp;

##### Training Methods

![alt text](/assets/artificialintelligence_dut/image-118.png)
![alt text](/assets/artificialintelligence_dut/image-120.png)
![alt text](/assets/artificialintelligence_dut/image-119.png)

&nbsp;

##### Characteristics

Temporal and recursive properties: input generally comes from two sources, $the previous state h_{t-1}, and the input at the current state x_t $.
Parameter sharing: the parameter matrices are shared at every step. The main parameter matrices also correspond to the two sources above, W and U.
Cell design: GRU and LSTM cells were designed to address exponentially vanishing gradients and exploding gradients during RNN updates, and to control the proportion of information retained by a cell

Recurrent neural networks can remember only short-term stored sequences

![alt text](/assets/artificialintelligence_dut/image-121.png)

&nbsp;

#### LSTM

##### Long-Term Dependency Problem

![alt text](/assets/artificialintelligence_dut/image-129.png)

&nbsp;

##### Basics

![alt text](/assets/artificialintelligence_dut/image-131.png)
![alt text](/assets/artificialintelligence_dut/image-130.png)
![alt text](/assets/artificialintelligence_dut/image-132.png)
![alt text](/assets/artificialintelligence_dut/image-133.png)

&nbsp;

##### Forget Gate

![alt text](/assets/artificialintelligence_dut/image-134.png)

##### Input Gate

![alt text](/assets/artificialintelligence_dut/image-135.png)

##### Update Gate

![alt text](/assets/artificialintelligence_dut/image-136.png)

##### Output Gate

![alt text](/assets/artificialintelligence_dut/image-137.png)

##### Summary

Has a separate cell state
Uses the input and forget gates to decide what to retain or discard
New information ሚ𝐶𝑡 comes from ht-1 and xt
The output gate controls the output of the cell state
![alt text](/assets/artificialintelligence_dut/image-139.png)
![alt text](/assets/artificialintelligence_dut/image-138.png)

&nbsp;

#### GRu

![alt text](/assets/artificialintelligence_dut/image-142.png)
![alt text](/assets/artificialintelligence_dut/image-143.png)
![alt text](/assets/artificialintelligence_dut/image-144.png)

&nbsp;

#### Stacked RNN

![alt text](/assets/artificialintelligence_dut/image-147.png)

&nbsp;

#### Bidirectional RNN

![alt text](/assets/artificialintelligence_dut/image-148.png)

&nbsp;

#### Exercises

![alt text](/assets/artificialintelligence_dut/image-122.png)
![alt text](/assets/artificialintelligence_dut/image-123.png)
![alt text](/assets/artificialintelligence_dut/image-124.png)
![alt text](/assets/artificialintelligence_dut/image-125.png)
![alt text](/assets/artificialintelligence_dut/image-126.png)
![alt text](/assets/artificialintelligence_dut/image-127.png)
![alt text](/assets/artificialintelligence_dut/image-128.png)
![alt text](/assets/artificialintelligence_dut/image-140.png)
![alt text](/assets/artificialintelligence_dut/image-141.png)
![alt text](/assets/artificialintelligence_dut/image-145.png)
![alt text](/assets/artificialintelligence_dut/image-146.png)















































