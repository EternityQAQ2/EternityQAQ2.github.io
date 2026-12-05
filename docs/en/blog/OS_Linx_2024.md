---
title: Dalian University of Technology Operating Systems Course Summary
tags:
  - DUT
  - Operating Systems
createTime: 2024/05/21 23:42:50
permalink: /en/blog/hmkcvugt/
---
# OS  
***created by Linx-2024***
##  I. Overview of Operating Systems
*“This is an... adventure in a foreign land. This is a... challenge to humanity. This is also a... voyage with no turning back.”*
###  Definition and Objectives of an Operating System

Definition: An operating system is **system software** that controls and manages a computer system's hardware and software, and allocates and schedules resources.
Objectives: convenience, effectiveness (improving system resource utilization and system throughput), extensibility, and openness.

###   Characteristics of an Operating System

The most fundamental characteristics, each a prerequisite for the other: concurrency and sharing;
(1) **Parallelism**: two or more events can occur at the same instant. A multicore CPU can achieve parallelism; a single cpu runs only one program at any instant;
(2) **Concurrency**: two or more events can occur within the same time interval. To the user, every program appears to be running, but in reality the programs execute alternately.
For example, I play games from 9:00-9:10 and watch videos from 9:10-9:20. Overall, from 9:00-9:20, I am **executing concurrently**.
If I play games with my left hand and watch videos with my right hand, this is **parallel execution**.
(3) Sharing: operating system resources can be used jointly by multiple concurrent programs; this is called resource sharing.
Mutually exclusive sharing: when a resource is occupied by one program, other programs that want to use it can only wait.
Simultaneous access: a resource is accessed concurrently by multiple programs.
(4) Virtualization: transforming one physical entity into several logical entities.

### The Operating System as Manager of Computer System Resources
1) Processor management
In a multiprogramming environment, processors are allocated and run with processes (or threads) as the basic units, so processor management can be reduced to process management.
During concurrency, multiple processes run in the computer simultaneously. Thus, deciding when to create and terminate processes, how to manage them, how to avoid conflicts, and how to share resources appropriately are the primary tasks of process management.
The main functions of process management include process control, process synchronization, interprocess communication, deadlock handling, and processor scheduling.
2) Memory management
Memory management provides a good environment for multiprogram execution, makes the system convenient to use, and improves memory utilization. It mainly includes memory allocation, address mapping, memory protection and sharing, and memory expansion.
3) File management
Information in a computer exists in the form of files. The part of the operating system responsible for file management is called the file system. File management includes file storage space management, directory management, file read/write management, and protection.
4) Device management
The main tasks of device management are to fulfill users' I/O requests, make various devices convenient to use, and improve device utilization. Its main functions include buffer management, device allocation, device handling, and virtual devices.
### Interrupt Mechanism
When an interrupt occurs, the CPU immediately switches to **kernel mode** to perform management work;
After an interrupt occurs, the currently running process pauses, and the operating system kernel handles the interrupt;
Different interrupt signals receive different handling.

Internal interrupts (also called “exceptions,” “aborts,” and “traps”) ------- Signal source: inside the CPU, related to the currently executing instruction;
External interrupts (interrupts) ---------- Signal source: outside the CPU, unrelated to the currently executing instruction.
### Clock Calls
Among a computer's various components, the clock is the most critical device.
The clock's first function is timekeeping. The operating system must manage the clock to provide users with standard system time.
In addition, managing clock interrupts enables process switching.
Examples include implementing round-robin time-slice scheduling in time-sharing operating systems; controlling execution by deadlines in real-time systems; and measuring a job's execution progress through clock management in batch systems.
Thus, every aspect of system management depends on the clock.

### Primitives
In an operating system designed with a layered structure, the lowest level necessarily contains small callable shared routines, each performing a specified operation.
Their characteristics are:
They reside at the lowest level of the operating system, closest to the hardware.
These programs execute atomically—their operations must complete in one uninterrupted sequence (primarily for system security and ease of management).
These programs have short execution times and are called frequently.
Programs with these characteristics are generally called primitives (Atomic Operation). A direct way to define a primitive is to disable interrupts, complete all its actions indivisibly, and then re-enable interrupts.
Some operations in device drivers, CPU switching, interprocess communication, and other system functions can be defined as primitives, making them part of the kernel.
#### System Calls
System calls are the interface layer through which user processes enter the kernel. They are not themselves kernel functions, but are implemented by kernel functions. After entering the kernel, different system calls locate their corresponding kernel functions, known as the system calls' “service routines.”

The general flow is: a user operation requires a system call, a trap exception occurs, execution switches to kernel mode, and the operation is performed.
##### Functional Categories
These system calls can be roughly divided by function into the following categories:
Device management. Requesting or releasing devices, starting devices, and related functions.
File management. Reading, writing, creating, and deleting files.
Process control. Creating, terminating, blocking, and waking processes.
Interprocess communication. Passing messages or signals between processes.
Memory management. Allocating and reclaiming memory, and obtaining the size and starting address of the memory region occupied by a job.
Clearly, system calls run in the system's kernel mode.
Using system functions through system calls ensures system stability and security, preventing users from arbitrarily modifying or accessing system data or commands.
A system call command is implemented by one or more subroutine modules provided by the operating system.

### Operating System Architectures: Monolithic Kernels and Microkernels
1. Monolithic kernel
A monolithic kernel system runs the operating system's main functional modules as one tightly integrated whole in kernel mode, providing high-performance system services to applications.
Because management modules share information and can effectively exploit one another's capabilities, this architecture has unrivaled performance advantages.
However, as architectures and application requirements evolve, operating systems must provide more services through increasingly complex interfaces. Their design scale grows rapidly, and operating systems also face a “software crisis.”
To address this, operating system designers try to divide the kernel into layers such as basic process management, virtual memory, I/O and device management, IPC, and file systems, according to complexity, time constants, abstraction levels, and other factors. They then define service structures between layers to improve kernel modularity. However, intricate interactions between layers make clear interlayer interfaces very difficult to define, and these complex interactions also make layer boundaries extremely blurred.
2. Microkernel
The microkernel architecture was proposed to address the difficulty of maintaining operating system kernel code. It retains the most basic functions (such as process management) in the kernel while moving functions that do not require kernel mode into user mode, reducing kernel design complexity. Operating system code moved outside the kernel is divided into service programs according to layering principles. These programs execute independently and communicate with one another through the microkernel.
The microkernel structure effectively separates the kernel from services and services from one another, making interfaces clearer and greatly reducing maintenance costs. Each part can be optimized and evolved independently, ensuring operating system reliability.
The main problem with microkernels is performance: frequent switches between kernel mode and user mode impose substantial operating system execution overhead.
Therefore, some operating systems move frequently used system services back into the kernel to ensure system performance.
However, considerable experimental data shows that architecture is not the primary cause of performance degradation, and that its performance improvements can more than compensate for switching overhead.
To reduce switching overhead, another proposed solution links system services into user programs as runtime libraries. This architecture is called a library operating system.
***
## II. Processes and Threads
*"You can't understand one person until you consider things from his point of view"--\<To kill a mockingbird\>*
Process control block (PCB): a general data structure used to describe and control process execution. It records the process's current state and all information controlling its execution, and is the sole identifier of a process's existence.
Processes (Process) and threads (Thread):

Process: the system's **basic unit of resource allocation and scheduling**.
Thread: the operating system's **smallest unit of execution scheduling**.

Differences and relationships:
A process can have one or more threads;
Threads are contained within a process and are the units that actually perform its work;
A process's threads share its resources;
A process can have multiple concurrent threads, each performing a different task.

### Five Process States
Ready: all other resources (process control block, memory, stack space, heap space, etc.) are prepared, and **only the CPU is missing**.
Running: the process has obtained the CPU and its program is executing.
Blocked: the process relinquishes the CPU for some reason (usually IO); blocked processes are placed in queues.
New: during creation, the process has a PCB but its other resources are not yet ready.
Terminated: the process has ended and the system cleans up or reclaims its PCB.

### Multithreading Models
1. **N:1** User threads:kernel threads 
    Advantages:
    + Compared with the one-to-one model, thread switching in the many-to-one model is much faster.
    + Since multiple user threads correspond to one kernel thread, the number of user threads is virtually unlimited.
    Disadvantages:
    + If one user thread blocks, none of the threads can execute (because there is only one kernel thread).
2. **1:1** User threads:kernel threads
    Advantages:
    + User threads gain the same advantages as kernel threads.
    + Better concurrency: when one user thread blocks on a system call, another thread can run.
    Disadvantages:
    + High kernel overhead.
3. **N:M** User threads:kernel threads
    Advantages:
    + No limit on an application's thread count.
    + Multiple threads can run concurrently; when one thread blocks, the kernel can schedule another to execute.

### Interprocess Communication

1. Shared memory allows unrelated processes to access the same physical memory region;
2. Socket (socket) communication: domain sockets provided by Unix offer functionality similar to network sockets, as used by Nfinx, uWSGI, etc.
3. Pipe communication.
***
## III. CPU Scheduling
*“I really like this comment from a Bilibili user: patriotism is like underwear; nobody can do without it. But if someone wears it on their head and parades around, there is definitely something wrong with them.”*
CPU scheduling is the process of selecting a process from the ready queue and allocating the CPU to it.

### Scheduling Levels

1. High-level scheduling (job scheduling)
Scheduling between main memory and secondary storage. Select a job from external storage, create a process for it, and allocate resources.
2. Ultimate scheduling (memory scheduling)
Move processes that temporarily cannot proceed to external storage.
3. Low-level scheduling (process scheduling)
Select a process from the ready queue, allocate the CPU to it, and change it to the running state.


### Scheduling Algorithms
1.  **First-Come, First-Served Scheduling Algorithm (FCFS)**:
    Schedule jobs in arrival order, giving priority to the job that has waited longest.
    Disadvantage: short processes may have very large weighted turnaround times.
    Suitable for both job scheduling and process scheduling.
2.  **Shortest Job First Scheduling Algorithm (SJF)**:
    Calculate priority according to job length: the shorter the job, the higher its priority.
    Disadvantages:
    (1) A job's running time must be known in advance.
    (2) Very unfavorable to long jobs.
    (3) Human-computer interaction cannot be achieved with SJF.
    (4) The algorithm completely ignores job urgency, so urgent jobs cannot be guaranteed timely processing.

3.  **Priority Scheduling Algorithm**
    Nonpreemptive/preemptive.
    Each process has a priority, represented by a priority number.
    If priorities differ, schedule the process with the highest priority; if they are equal, schedule in FCFS order.

4.  **Round-Robin (RR) Algorithm**
    The clock generates an interrupt at regular intervals. The running process enters the ready state, and FCFS selects a process from the ready queue for execution.

5.  **Multilevel Queue Scheduling**
    Divide the ready queue into multiple queues with different priorities. After entering the system, a process is assigned to a fixed queue according to its circumstances (such as memory size, priority, or process type). Priority scheduling is used between queues, while each queue uses its own scheduling algorithm.
    For example, foreground interactive processes and background batch processes are placed in separate queues, with higher priority for foreground interactive processes. Foreground interactive processes use RR; background batch processes use FCFS.
    Low-priority processes cannot run until high-priority processes finish. If a high-priority process arrives while a low-priority process is running, it can preempt the CPU.

6.  **Multilevel Feedback Queue Scheduling Algorithm**

	![alt text](/assets/os/image-5.png)

    1. Order jobs according to first-come, first-served, and create N ready queues Q1, Q2…QN, each capable of holding many jobs;
    2. Assign different priorities to these N ready queues. The first queue has the highest priority, the second the next highest, and each subsequent queue a progressively lower priority;
    3. Set a time slice for each ready queue. The higher its priority, the shorter the time slice assigned by the algorithm. Adjust time-slice sizes to actual job (process) requirements;
    4. When a process enters a queue to wait for scheduling, it first waits in Q1, the highest-priority queue.
    5. Schedule processes from high-priority queues first. When no processes remain to schedule in a high-priority queue, schedule from the next-highest queue. For example, with Q1,Q2,Q3, schedule Q2 only when no process is waiting in Q1; likewise, schedule Q3 only when both Q1,Q2 are empty.
    6. Processes within the same queue are scheduled by ( round-robin scheduling ). For example, if Q1's time slice is N, a job in Q1 that has not finished after N time units enters Q2 to wait. If it still cannot finish after Q2's time slice, it continues to the next queue until completion.
    7. If a new job arrives while a process in a low-priority queue is running, the CPU is immediately allocated to the newly arrived job after the current time slice finishes: **preemptive CPU scheduling**.

***
## IV. Synchronization and Mutual Exclusion
*“Will you win? I will. After all, I am the strongest.”*
**Mutual exclusion**: several program segments are distributed among different processes. When one process executes one of these segments, other processes cannot execute any of their corresponding segments and must wait until that process finishes before continuing.

**Synchronization**: several program segments distributed among different processes must execute in a strict order determined by the task to be completed. For example, when sending and receiving data, the sender must send before the receiver can receive.

**Critical resource**: a shared resource that only one process can use at a time. Resources shared by processes through mutual exclusion are called critical resources. Hardware examples include printers and tape drives; software examples include message queues, variables, arrays, and buffers. Processes share these resources in a mutually exclusive manner.

**Critical section**: the code segment in each process that accesses a critical resource is called a critical section (criticalsection). Only one process may enter a critical section at a time; once it enters, others cannot enter. Whether the resource is hardware or software, multiple processes must access it with mutual exclusion. Critical sections in multiple processes involving the same critical resource are called related critical sections. A critical section generally should not run too long: as long as the thread executing in it has not left, all other threads trying to enter it are suspended and wait, affecting program performance to some extent.

### Methods for Mutually Exclusive Access to Critical-Section Resources
#### 1. Principles
1. Allow entry when idle: a process may enter when the critical section is idle.
2. Wait when busy: wait if a process is already in the critical section.
3. Bounded waiting: prevent indefinite waiting.
4. Yield while waiting: if a process cannot enter the critical section, release the processor.

#### 2. Methods
1. **Single-flag method (violates entry when idle)**
When turn = 0, P0 may access the critical section; when turn = 1, P1 may access it.
Disadvantages:
    1. Only two processes can share one flag variable; it cannot provide mutual exclusion for multiple processes.
    2. The two processes must alternate entering the critical section. If P1 enters and exits, setting turn=0, and P0 then never enters, P1 will remain blocked when it tries to enter again because turn1!=1.
2.  **Two-flag check-first method (violates waiting when busy)**
Assume two processes P0 and P1 and two flags (flag0, flag1). First check whether the other process is in the critical section; if it is not accessing the critical section, enter it.
Disadvantage:
P0 and P1 may enter the critical section simultaneously.
3.  **Two-flag check-after method (violates entry when idle and bounded waiting)**
Set your own flag first, then check the other process's flag; if the other flag is TRUE, wait.
4.  **Peterson’s Alogorithm(Peterson's algorithm)**
Use a flag array and a flag variable (turn). The yielding process indicates that it wants to enter the critical section (if process i yields, set flag[i] = true), then gives the other process permission to enter (if process j receives the turn, set turn = j). Simulating this shows that the first process to yield enters first, and the later process to yield enters later.
5.  **Mutex lock**
A process must obtain the key before entering the critical section; otherwise it cannot enter.
6. **Semaphore**
Implemented using P (wait function) and V (signal function).

### Classic Semaphore Problems.

#### 1. Producer Problem

A group of producer processes and a group of consumer processes share an initially empty buffer of size n. A producer can put a message into the buffer only when it is not full; otherwise it must wait. A consumer can read a message only when the buffer is not empty; otherwise it must wait. Because the buffer is a critical resource, it allows only one producer to insert a message or one consumer to remove a message at a time.
**Relationship analysis**:
Producers and consumers access the buffer with mutual exclusion. For “messages,” they cooperate: only after a producer produces a message can a consumer use it, so they also have a synchronization relationship.
```C
	seamphore mutex=1;    // Critical-section mutual-exclusion semaphore
	seamphore empty=n;  // Empty buffers
	seamphore full=0;    // Buffer initially empty
	producer(){                // Producer process
		while(1){
			produce an item in nextp;   // Produce data
			P(empty);(P whatever you use)// Acquire an empty buffer unit
			P(mutex);(enclose with mutual exclusion)  // Enter the critical section
			add nextp to buffer;  (action)// Put data in the buffer
			V(mutex);(enclose with mutual exclusion)  // Leave the critical section and release the mutex semaphore
			V(full);(V whatever you provide)// Increase the full-buffer count by 1
		}
	}
	consumer(){      // Consumer process
		while(1){
			P(full);    // Acquire a full buffer unit
			P(mutex);  // Enter the critical section
			remove an item from buffer;  // Remove data from the buffer
			V(mutex);    // Leave the critical section and release the mutex semaphore
			V(empty);    // Increase the empty-buffer count by 1
			consume the item;   // Consume data
		}
	}

```
#### 2. Oranges and Apples
There is a plate on the table that can hold only one piece of fruit at a time. Dad only puts apples on the plate, Mom only puts oranges on it, the son only eats the oranges on the plate, and the daughter only waits for apples. Dad or Mom may put a piece of fruit on the plate only when it is empty; the son or daughter may take fruit only when the plate holds the fruit they want.
**Relationship analysis**:
Dad and Mom have a mutual-exclusion relationship. Dad and daughter, and Mom and son, have synchronization relationships, and these two pairs of processes must be connected. The son and daughter have neither mutual exclusion nor synchronization with each other because they execute according to selection conditions.

```C
	semaphore plate=1,apple=0,orange=0;
	dad(){
		while(1){
			prepare an apple;
			P(plate);   // Mutually exclusive removal and placement of fruit
			put the apple on the plate;  // Put an apple on the plate
			V(apple);   // Allow an apple to be taken
		}
	}
	mom(){
		while(1){
			prepare an orange;
			P(plate);
			put the orange on the plate;
			V(orange);
		}
	}
	son(){
		while(1){
			P(orange);  // Mutually exclusive removal of an orange from the plate
			take an orange from the plate;
			V(plate);  // Allow fruit to be placed on or taken from the plate
			eat the orange;
		}
	}
	daughter(){
		while(1){
			P(apple);
			take an aplle from the plate;
			V(plate);
			eat the apple;
		}
	}

```

### 3. Readers-Writers Problem
Two groups of concurrent processes, readers and writers, share a file. Two or more reading processes can access shared data simultaneously without side effects. However, a writing process accessing shared data simultaneously with another process may cause data inconsistency. Therefore:
① Multiple readers may read the file simultaneously;
② Only one writer may write information to the file;
③ Until a writer finishes writing, no other reader or writer may operate;
④ Before a writer writes, all existing readers and writers should exit.
```C++
	int count=0;
	semaphore mutex=1;
	semaphore rw=1;
	semaphore w=1; // Implement writer priority
	writer(){
		while(1){
			P(w);  // Enter when no writing process is requesting access
			P(rw);   // Mutually exclusive access to the shared file
			writing
			V(rw); // Release the shared file
			V(w);   // Restore access to the shared file
		}
	}
	reader(){
		while(1){
			P(w);  
			P(mutex);   // Mutually exclusive access to the count variable
			if(count==0)  // When the first reader reads the shared file
				P(rw)  // Block writers
			count++;
			V(mutex);   // Release the mutex variable count
			V(w);
			reading;
			P(mutex); 
			count--;
			if(count==0)   // When the last reader finishes reading the shared file
				V(rw);  // Allow writers to write
			V(mutex);
		}
	}
```
### 4. Dining Philosophers Problem
Five philosophers sit around a circular table. A chopstick lies between each pair of neighboring philosophers, and a bowl of rice sits between two chopsticks. The philosophers devote their lives to thinking and eating; thinking does not affect others. Only when hungry does a philosopher try to pick up the left and right chopsticks, one at a time. If someone else holds a chopstick, the philosopher must wait. A hungry philosopher can eat only after acquiring both chopsticks. After eating, the philosopher puts them down and resumes thinking.
1) Each of the five philosophers and their left and right neighbors access the chopsticks between them with mutual exclusion.
2) Organizing the approach: clearly, the five philosophers correspond to five processes. The key is to let a philosopher obtain both chopsticks without causing deadlock or starvation. There are two solutions: let them acquire both chopsticks at once, or establish rules for each philosopher's actions to prevent starvation or deadlock.
3) Semaphore setup: a mutual-exclusion semaphore array chopstick[5]={1,1,1,1,1} controls exclusive access to the five chopsticks. Philosophers are numbered 0~4. Philosopher I's left chopstick is numbered i, and the right chopstick is numbered (i+1)%5.
```C++
	semaphore chopstick[5]={1,1,1,1,1};
	semaphore mutex=1;
	Pi(){
		do{
			P(mutex);  // Obtain the mutex before taking chopsticks
			P(chopstick[i]);  // Take the left chopstick
			P(chopstick[(i+1)%5]);// Take the right chopstick
			V(mutex);  // Release the semaphore for acquiring chopsticks
			eat;
			V(chopstick[i]);  // Return the left chopstick
			V(chopstick[(i+1)%5]);// Return the right chopstick
			think;
		}while(1);
	}
```
### Monitors
Purpose: simplify pv operations and manage processes.
Structure:
	- Name
	- Description of shared data structures
	- A set of procedures operating on the data structures
	- Statements initializing shared data inside the local monitor
Essentially, a monitor manages the primitives wait and signal for inserting and retrieving data. Monitors also provide mutual exclusion by default, reducing the programmer's burden.
***
## V. Deadlock
*"All tragedy erased. I see only wonders..."*
*“I have forgotten every tragedy, leaving only brilliant, shining miracles.”*
### Concept
**Deadlock (Deadlock)**: a situation in which two or more processes wait for one another during execution because they compete for resources. Without external intervention, none can progress. The system is then said to be in a deadlocked state or to have a deadlock.
Processes that wait for one another forever are called deadlocked processes.
Occupied resources or other processes that require their cooperation will successively become deadlocked, potentially paralyzing the entire system.  

**Conditions for Deadlock**
1. Fundamental conditions: insufficient resources and improper process ordering.
2. Necessary conditions:
	1. Mutual exclusion. A resource belongs exclusively to one process for a period of time.
	2. No preemption. Processes release their own resources.
	3. Hold and wait. A process already holds one resource and wants another.
	4. Circular wait. There is a cycle: A-->B-->C-->A, each waiting for another's resources.
### Deadlock Handling
1. Deadlock prevention. Break the four deadlock conditions.
	1. Break mutual exclusion.
	2. Break no preemption.
	3. Break hold and wait. Used resources must be released before acquiring new ones.
	4. Break circular wait. Acquire only resources with sequence numbers higher than those already held.
2. **Deadlock avoidance**. Avoid deadlock dynamically.
	Deadlock avoidance divides system states into two types: **safe states** (the system can allocate each process its required resources up to its maximum demand in an order such as <P1,P2,…,Pn>, called a safe sequence <P1,P2,…Pn>, so that every process can complete in turn) and unsafe states. A safe state avoids deadlock; conversely, an unsafe state may lead to deadlock.
	**Banker's algorithm (see the example for details)**
	1. Available-resource vector Avaliable. An array of m elements, each representing the available quantity of one resource type, initially equal to the total available quantity of that type configured in the system. Each element represents the available quantity of one resource type, initially equal to the total available quantity of that type configured in the system. Its value changes dynamically as resources of that type are allocated and reclaimed. If Available[j]=K, the current maximum quantity of resource type Rj in the system is K.

	2. Maximum-demand matrix Max. An n×m matrix defining each of the n processes' maximum demand for the m resource types. If Max[i, j]=K, process i's maximum demand for resource type Rj is K.

	3. Allocation matrix Allocation. An n×m matrix defining the quantity of each resource type currently allocated to each process. If Allocation[i, j]=K, process i currently has K resources of type Rj.

	4. Need matrix Need. An n×m matrix representing the remaining quantity of each resource type needed by each process. If Need[i, j]=K, process i needs K more resources of type Rj to complete its task.
	Their relationship is:    
	<div align="center"><b>Need[i, j] = Max[i, j] -Allocation[i, j]</b></div>
	
	**Banker's Algorithm Example:**
	<!-- Simulated table header row, with "Available" spanning multiple columns -->  
	|    |   |  |   |   |   |   |   |   |   |
	|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
	|    | A | B | C | A | B | C | A | B | C |
	| p0 | 7 | 5 | 3 | 0 | 1 | 0 | 3 | 3 | 2 |
	| p1 | 3 | 2 | 2 | 2 | 0 | 0 |   |   |   |
	| p2 | 9 | 0 | 2 | 3 | 0 | 2 |   |   |   |
	| p3 | 2 | 2 | 2 | 2 | 1 | 1 |   |   |   |
	| p4 | 4 | 3 | 3 | 0 | 0 | 2 |   |   |   |
	
	The first three ABC groups are MAX,ALLOCATION,AVAILABLE.
	Use matrix subtraction: MAX[i]-ALLOCATED[I] = NEED[i] to obtain the NEED matrix. Compare it with the remaining AVAILABLE to find a safe sequence.
	p1,p3,p4,p2,p0.
  
<!-- Note: Markdown itself does not support merged cells; spaces and alignment simulate "Available" spanning multiple columns here -->
3. **Deadlock detection**.

![alt text](/assets/os/image-7.png)

In a resource-allocation graph, find a process node Pi that is neither blocked nor isolated. Under favorable conditions, Pi can obtain its required resources, continue running until completion, and then release all its resources. This is equivalent to deleting all its request and allocation edges, making it an isolated node.
Resources released by Pi can wake processes blocked waiting for them; previously blocked processes may become unblocked. Repeat the above procedure, deleting request and allocation edges.
If all edges can be removed so that every process node becomes isolated, the graph is completely reducible; otherwise, it is not completely reducible. An irreducible graph contains a deadlock.
4. **Deadlock removal**.
	1. Suspend some processes. Preempt resources.
	2. Terminate some processes.
	3. Roll back processes.
***
## VI. Memory Management
*“Survival or destruction, this is a question worth considering.”*


Memory management (Memory Management) is among the most important and complex aspects of operating system design.
Although computer hardware develops rapidly and memory capacity keeps growing, main memory still cannot hold all programs and data required by every user process and the system. The operating system must therefore partition memory reasonably and allocate it dynamically and effectively.
The operating system's partitioning and dynamic allocation of memory is the concept of memory management.
Effective memory management is vital in multiprogramming. It makes memory convenient to use and improves utilization, and can also logically expand memory through virtualization.

### Functions

Memory management functions include:

1. Memory-space allocation and reclamation: the operating system allocates and manages main memory, freeing programmers from storage-allocation concerns and improving programming efficiency.
2. Address translation: in a multiprogramming environment, logical addresses in programs cannot coincide with physical addresses in memory, so memory management must translate logical addresses to the corresponding physical addresses.
3. Memory-space expansion: logically expand memory using virtual memory or automatic overlay techniques.
4. Memory protection: ensure each job runs within its own storage space without interfering with others.

### Program Loading and Linking

![alt text](/assets/os/image-8.png)

Transforming a user's source program into a program executable in memory generally requires these steps:
Compilation: the compiler compiles the user's source code into several object modules.
Linking: the linker links the compiled object modules and required library functions into a complete load module.
Loading: the loader loads the load module into memory for execution.

#### Linking Methods
Static linking: before program execution, link all object modules and required library functions into a complete executable program that will not subsequently be separated.

Load-time dynamic linking: link the object modules obtained by compiling the user's source program as they are loaded into memory.

Runtime dynamic linking: link certain object modules only when they are required during program execution. This facilitates modification, updating, and sharing of object modules.

#### Loading Modes
1) Absolute loading.

	If the program's memory location is known at compile time, the compiler generates object code with absolute addresses. The absolute loader loads programs and data according to the addresses in the load module. Because logical addresses in the program are identical to actual memory addresses, program and data addresses do not need modification.

	Absolute loading is suitable only for a single-program environment. Absolute addresses used by a program may be specified during compilation or assembly, or directly by the programmer. Usually, symbolic addresses are used in programs and converted to absolute addresses during compilation or assembly.

2) Relocatable loading.

	In a multiprogramming environment, multiple object modules usually have starting addresses of 0, and other program addresses are relative to that starting address, so relocatable loading should be used.

	Load the module into a suitable memory location according to current memory conditions. Modifying instructions and data in the object program during loading is called relocation. Because address translation normally completes once at load time, it is also called static relocation.

3) Dynamic runtime loading, also called dynamic relocation, is required when a program moves within memory.

	After loading a module into memory, the loader does not immediately convert its relative addresses to absolute addresses, but postpones translation until the program actually executes.

### Contiguous Memory Allocation Management

1. **Single Contiguous Allocation**
Memory is divided into a system area and a user area. The system area is reserved for the operating system, usually at low addresses; the user area is all memory outside the system area provided to users.
This method requires no memory protection.
Its advantages are simplicity, no external fragmentation, support for overlays, and no need for additional technical support.
Its disadvantages are that it works only for single-user, single-task operating systems, has internal fragmentation, and has extremely low memory utilization.

2. **Fixed-Partition Allocation**

![alt text](/assets/os/image-9.png)

Fixed-partition allocation is the simplest multiprogramming memory-management method. It divides user memory into several fixed-size regions, each holding only one job.
Whenever a partition is free, a suitably sized job can be selected from the backup job queue in external storage and loaded into it; this repeats.
There are two ways to divide fixed partitions.
Equal-size partitions: used when one computer controls several identical objects; lacks flexibility.
Unequal-size partitions: create many small partitions, a moderate number of medium partitions, and a few large partitions.
This partitioning has two problems. First, a program may be too large for any partition, forcing the user to use overlays. Second, main-memory utilization is low: a program smaller than a fixed partition still occupies the entire partition. The wasted space inside a partition is called internal fragmentation.

3. **Dynamic-Partition Allocation**

![alt text](/assets/os/image-10.png)

Dynamic-partition allocation, also called variable-partition allocation, dynamically partitions memory. Memory is not divided in advance; instead, when a process is loaded, a partition is created dynamically according to its size, fitting its needs exactly. Thus, partition sizes and counts vary. Dynamic partitions work well initially but later produce many small memory blocks. Over time, more fragments appear and memory utilization falls. These small blocks are called external fragments: storage space outside all partitions becomes increasingly fragmented, in contrast to internal fragmentation
in fixed partitions. Dynamic allocation algorithms include:
	1. First Fit algorithm: free partitions are linked in increasing address order. Search sequentially when allocating memory and **find the first free partition large enough to satisfy the request**. First Fit produces many small free partitions at low memory addresses, which every allocation search must pass through, increasing search overhead.
	2. Best Fit algorithm: free partitions form a list in increasing size order; find **the first free partition that satisfies the request**. Each best-fit allocation leaves a tiny, difficult-to-use memory block, producing the most external fragments.
	3. Worst Fit algorithm, also called Largest Fit: free partitions are linked in decreasing size order. Find the first partition satisfying the request, meaning **select the largest partition**.

### Noncontiguous Memory Allocation Management
*“The absolute strongest, the loneliness born of it, the one that teaches you love is————————the paging mechanism!”*
Noncontiguous allocation allows a program to be loaded into separate, nonadjacent memory partitions. Depending on whether partition sizes are fixed, it is divided into paging and segmentation. Paging is further divided into basic paging and demand paging, according to whether all pages of a job must be loaded before it runs. Basic paging is introduced below.

#### Basic Paging Mechanism
*“You are the challenger, paging mechanism.”*
##### Basic Concepts
1. The address structure consists of two parts: page number P and page offset W. Take a 32-bit machine as an example. A physical address consists of 32 binary digits. A page is generally 4KB, so the offset needs only 12 bits, leaving 20 bits for the page number. Thus, it can represent
this many pages: $$ 2^{20} $$
2. Page table. To locate the physical block corresponding to each page of a process, the system creates a page table for each process, recording each page's physical block number. Page tables are generally stored in memory. Their purpose is address mapping from page numbers to physical block numbers.
3. Translation lookaside buffer. If the entire page table is in memory, accessing a data item or instruction requires at least two memory accesses: first access the page table to determine the physical address, then access the data or instruction at that address. Clearly, this halves the usual instruction execution speed. Therefore, a high-speed cache with parallel lookup capability—the translation lookaside buffer, also called associative registers (TLB)—is added to the address-translation mechanism. It stores several currently accessed page-table entries to speed up translation. Address translation with a TLB proceeds as follows:
	1. After the CPU supplies a logical address, hardware translates it and sends the page number to the cache registers, comparing it against all page numbers in the TLB. A match means the required entry is in the TLB. Retrieve its frame number directly and concatenate it with the page offset to form the physical address. Data access then requires only one memory access.
	2. If no match is found, access the page table in main memory. After reading the entry, also store it in the TLB for potential subsequent access. If the TLB is full, replace an old entry according to an algorithm. Note: some processors search the TLB and the memory page table simultaneously, terminating the latter search on a TLB hit. TLB hit rates generally exceed 90%, reducing the paging speed penalty below 10%. TLB effectiveness relies on the well-known principle of locality, discussed later under virtual memory.
##### Basic Address-Translation Mechanism

![alt text](/assets/os/image-11.png)

The system generally has a page-table register (PTR) storing the page table's starting address F and length M in memory. When a process is not executing, these values reside in its process control block; they are loaded into the register only when it executes. Let page size be L. Translation from logical address A to physical address E proceeds as follows: calculate page number P(P=A/L) and offset W (W=A%L). Compare P with table length M; if P>= M, raise an out-of-bounds interrupt; otherwise continue. The address of P's page-table entry = page-table starting address F + page number P * entry length. Retrieve its content b, the physical block number. Calculate $$E=bL+W$$ and access memory with physical address E. Hardware automatically completes this entire process. For example, if L is 1K bytes and page 2 maps to physical block b=8, translate logical address A=2500 as follows: P=2500/1K=2, W=2500%1K=452. Look up page 2's physical block number,
which is 8, so E=81024+452=8644.

##### Two-Level Page Tables
*“Ciallo～(∠・ω< )⌒☆”*

![alt text](/assets/os/image-13.png)

Why use two-level page tables? Consider a 32-bit logical address space, 4KB pages, and 4B page-table entries. Mapping the entire logical address space requires 12 bits for the page size and 2^20 pages. Putting them all in a page table requires $$ 4B*2^{20}/4KB$$ pages, or 1K contiguous pages. This is unacceptable. Extending the page-mapping idea yields two-level paging: also map the page table's 10 pages of space and establish a higher-level page table storing those mappings. Mapping these 10 pages requires only 10 entries, so one page suffices for the higher-level table (it can hold 2^10=1024 entries). During execution, only this one page of the higher-level table needs to be loaded into memory; the process's page table and its own pages can be loaded later during execution.

#### Basic Segmentation Mechanism
*Without spending even a moment mourning the death of paging, segmentation now arrives on the battlefield!!!!!!!*
Paging was designed from the computer's perspective to improve memory utilization and computer performance. It is implemented through hardware and is entirely transparent to users;
Segmentation, by contrast, considers users and programmers, meeting needs such as convenient programming, information protection and sharing, dynamic growth, and dynamic linking.
##### Segmentation
Segmentation divides logical space according to a user process's natural segments. For example, a process consisting of a main program, two subprograms, a stack, and a data section can be divided into five segments. Each is addressed from 0 and allocated contiguous address space (contiguity is required within a segment but not between segments, so the job's overall address space is two-dimensional).
Its logical address consists of segment number S and segment offset W.
With a 16-bit segment number and 16-bit offset, a job can have at most 216=65536 segments, each up to 64KB long.

##### Segment Table
Each process has a segment table mapping logical space to memory space. Each entry corresponds to one segment and records its starting address in memory and its length.
| Segment number | Segment length | Starting address of this segment in main memory |
|----|----|-----------|
##### Address-Translation Mechanism

![alt text](/assets/os/image-12.png)

To translate process logical addresses to physical addresses, the system has a segment-table register holding starting address F and length M. Translation from logical address A to physical address E proceeds as follows: extract the leading bits of A as segment number S and the remaining bits as offset W. Compare S and M; if S is greater than or equal to M, raise an out-of-bounds interrupt; otherwise continue. The address of S's segment-table entry = segment-table starting address F + segment number S * entry length. Read the leading bits of the entry to obtain segment length C. If the offset >=C, raise an out-of-bounds interrupt; otherwise continue. Retrieve the segment's starting address b from the entry, calculate E = b + W, and access memory using E.


### Virtual Memory Management
#### Concept
To truly understand virtual memory, first understand the famous principle of locality in computing.

The famous Bill Joy (SUN's CEO) said: “When I was at the research institute, I often joked that caching was the only important idea in computer science. In fact, caching has profoundly influenced computer system design.” Broadly speaking, TLBs, page caches, and virtual memory are all caching techniques. Their underlying principle is locality, which applies to both program structure and data structures (going further, Dijkstra's famous paper on “goto statements considered harmful” also reflects a profound understanding of program locality).

Locality appears in two aspects:

**Temporal locality**: once an instruction executes, it may execute again soon; once data is accessed, it may be accessed again soon. A typical source of temporal locality is the large number of loops in programs.

**Spatial locality**: once a program accesses a storage unit, nearby units are likely to be accessed soon. Addresses accessed during a time interval may cluster in a certain range because instructions are normally stored and executed sequentially, and data is commonly clustered as vectors, arrays, tables, etc.

#### Definition and Characteristics
*“Just keep moving forward… as long as you do not stop… the road will keep extending… (ki bo mo ha la～)”*
Based on locality, a program can start executing after only part of it is loaded into memory, leaving the rest in external storage.
During execution, if accessed information is not in memory, the operating system loads the required part and then resumes execution.
Meanwhile, the operating system swaps temporarily unused contents out to external storage, freeing space for incoming information.
The system thus appears to provide users with memory much larger than actual memory, called virtual memory.
It is called virtual because this memory does not actually exist. Partial loading, demand loading, and replacement provided by the system (entirely transparent to users) create the impression of memory much larger than physical memory.

Virtual memory size is determined by the computer's address structure, rather than simply the sum of main and external memory. It has three main characteristics:
1. **Multiple loading**, meaning that a job need not be loaded entirely into memory at once but may be loaded in parts over multiple occasions.
2. **Swappability**, meaning that a job need not remain resident throughout execution but may be swapped in and out.
3. **Virtuality**, meaning that memory capacity is logically expanded so that users see much more memory than actually exists.

Virtual memory must be built upon noncontiguous memory allocation. There are three implementation methods:
1. Demand paging.
2. Demand segmentation.
3. Demand paged segmentation.

#### Page-Fault Interrupt Mechanism
In a demand-paging system, accessing a page absent from memory generates a page-fault interrupt, requesting the operating system to load the missing page.
The faulting process should be blocked (and awakened after paging completes). If memory has a free block, allocate it, load the page, and update its page-table entry. If no block is free, evict a page (writing it back to external storage if it was modified while in memory).
Like other interrupts, a page-fault interrupt involves saving the CPU environment, analyzing the cause, entering the page-fault handler, and restoring the CPU environment.
However, it differs from ordinary interrupts in two clear ways:
Its signal is generated and handled during instruction execution, rather than after an instruction finishes; it is an internal interrupt.
A single instruction may generate multiple page-fault interrupts during execution.

#### Page-Replacement Algorithms
*“Page replacement only needs to replace pages just right, while users have so much more to consider.”*
##### 1. Optimal Replacement Algorithm (OPT)

![alt text](/assets/os/image-14.png)

The Optimal (Optimal, OPT) replacement algorithm evicts the page that will never be used again or will not be accessed for the longest time, guaranteeing the lowest page-fault rate.
However, it cannot be implemented because we cannot predict which pages in a process's memory will remain unused longest. Optimal replacement can be used to evaluate other algorithms.
##### 2. First-In, First-Out (FIFO) Page-Replacement Algorithm

![alt text](/assets/os/image-15.png)

Evict the page that entered memory earliest, namely the page that has remained resident longest.
Implementation is simple: link loaded pages into a queue in arrival order, with a pointer always indicating the earliest page.
However, this does not match actual process behavior, because some pages are accessed frequently.
##### 3. Least Recently Used (LRU) Replacement Algorithm

![alt text](/assets/os/image-16.png)

Evict the page that has not been accessed for the longest time, assuming a page unused in the recent past may also remain unused in the near future.
For each page, an access field records the time since its last access. Replacement selects the current page with the largest value.
##### 4. Clock (CLOCK) Replacement Algorithm
When a page first enters main memory, its frame's use bit is set to 1; subsequent accesses also set it to 1. Candidate frames are treated as a circular buffer with an associated pointer. After replacement, the pointer advances to the next frame. When a page must be replaced, the operating system scans for a frame with use bit 0. Each encountered use bit of 1 is reset to 0. If all use bits are initially 0, the first encountered frame is replaced. If all are 1, the pointer makes a full circuit, clears every use bit, returns to its initial position, and replaces that frame's page.
Because it checks pages cyclically, this is called the CLOCK algorithm, also known as the Not Recently Used (Not Recently Used, NRU) algorithm.
##### 5. Enhanced clock Algorithm
CLOCK performs fairly close to LRU, and additional bits can improve its efficiency. Adding a modified bit to the use bit produces enhanced CLOCK. Each frame then belongs to one of four categories:
```
Ideal page-replacement order.
1. Not recently accessed and unmodified (u=0, m=0).
2. Not recently accessed but modified (u=0, m=1). 
3. Recently accessed but unmodified (u=1, m=0).
4. Recently accessed and modified (u=1, m=1).
```
#### Page-Allocation Policies
Resident set: the number of pages allocated to a process.
Resident-set allocation policies are:
1. Fixed allocation, local replacement
Allocate a fixed number of physical blocks to each process for its entire execution. On a page fault, evict a page only from that process's pages already in memory, then load the required page.
Determining the number of blocks per process is difficult: too few causes frequent faults; too many lowers CPU and other resource utilization.
2. Variable allocation, global replacement
This is the easiest physical-block allocation and replacement policy to implement. Allocate some blocks to each process, while the operating system maintains a free-block queue.
On a page fault, take a physical block from the free queue, allocate it to the process, and load the requested page into it.
3. Allocate a certain number of physical blocks to each process. On a fault, replace only a page belonging to that process, so other processes are unaffected.
If a process faults frequently, allocate more blocks until its fault rate becomes appropriate;
Conversely, if its fault rate is particularly low, reduce its allocation appropriately.

#### When to Load Pages
1. Prepaging policy
Based on locality, loading several adjacent pages at once may be more efficient than loading one at a time.
However, if most loaded pages are not accessed, this is inefficient. Predictive prepaging therefore loads pages expected to be accessed soon. Current prepaging success rates are only about 50%, so it is mainly used when a process is initially loaded, with the programmer specifying which pages to load first.
2. Demand-paging policy
When a running process requests a needed page absent from memory, the system loads it. Such a page will definitely be accessed, and the policy is easy to implement, so most current virtual-memory systems use it. Its disadvantage is loading only one page at a time; many page-ins and page-outs incur excessive I/O overhead.
#### Thrashing and Working Sets
*“Lights will guide you home,and ignite your bones.”*
##### Thrashing
A worst-case page-replacement situation occurs when a page just swapped out must immediately be brought back in, while a page just brought in must immediately be swapped out. This frequent paging behavior is called thrashing.
If a process spends more time paging than executing, it is thrashing.
The main cause of frequent page faults (thrashing) is that a process frequently accesses more pages than there are available physical frames.
Virtual memory can retain more processes in memory to improve system efficiency. In a stable state, process blocks occupy nearly all main memory, giving the processor and operating system direct access to as many processes as possible.
If managed poorly, however, the processor spends most of its time swapping blocks—requesting page-ins—instead of executing process instructions, greatly reducing efficiency.
**Solution**: terminate some processes.
##### Working Set
A working set (or resident set) is the set of pages a process accesses during a time interval.
Frequently used pages should remain in the working set, while pages unused for a long time should be discarded. Choosing an appropriate working-set size prevents thrashing.
The working-set model works by having the operating system track each process's working set and allocate more physical blocks than its working-set size.
If free physical blocks remain, load another process to increase the degree of multiprogramming. If the sum of all working sets grows beyond available physical blocks, suspend a process, swap its pages out, and allocate its blocks to others to prevent thrashing.
Choosing the working-set size correctly significantly affects memory utilization and system throughput.

***
## VII. File Management
*“Life has no inherent meaning. Everything goes through four stages: creation, rise, decline, and extinction. So does life, so does humanity, and so does the solar system. But that does not mean I will despair. In this brief span of time, like a firework blooming, enjoying the gift of time is enough to make me happy. Yes, I think it is like choosing to care for a cat even knowing it will leave one day. Knowing the ending makes me cherish the present. ‘Really?’ ‘At least I hope so.’”*

### Concepts and Definitions
A file (File) is an important operating system concept.
During system operation, the computer schedules and allocates resources with processes as the basic unit; for user input and output, files are the basic unit.
Most applications take input through files and save output in files for long-term information storage and future access.
When using files for application input and output, users also want to access, modify, and save them, maintaining and managing them. This requires a file-management system; the operating system's file system (File System) fulfills these requirements.
From the user's perspective, the file system is an important part of the operating system. Users care about naming, classifying, and finding files, ensuring data security, and available file operations. They care little about details such as secondary-storage layout or managing the file's secondary-storage area.
The file system abstracts resources associated with secondary storage, letting users conveniently use files without knowing their attributes, storage-media characteristics, or exact locations on the media.
Users create files through the file system, provide application input and output, and manage resources.
First, understand file structure, defined from the bottom up.
1) Data item
**A data item is the lowest-level form of data organization in a file system**, divided into two types:
Elementary data item: a value describing an object's attribute, such as a name, date, or identification number. It is the smallest named logical unit of data, or atomic data.
Composite data item: consists of multiple elementary data items.
2) Record
**A record is a collection of related data items**, describing an object's attributes in some respect. For example, an applicant registration record includes name, birth date, school code, identification number, and other fields.
3) File
**A file is a collection of related information defined by its creator, logically divided into structured and unstructured files**.
A structured file consists of similar records, such as application-information records for all applicants to a school, and is also called a record file. An unstructured file is viewed as a character stream, such as a binary or character file, and is also called a stream file.
Although the above gives a structured account, there is actually no strict definition of a file. Operating systems normally organize programs and data into files.
Files can contain numbers, letters, or binary code; the basic access unit may be a byte, line, or record.
Files can be stored long-term on hard disks or other secondary storage, support controlled shared access between processes, and be organized into complex structures.

### Logical File Structure
Unstructured files (stream files) and structured files (record files).
#### Unstructured Files (Stream Files)
Unstructured files are the simplest form of file organization.
An unstructured file organizes data sequentially into records and accumulates them, forming a collection of ordered, related information items measured in bytes (Byte).
Because an unstructured file has no structure, records can only be accessed through exhaustive searching, making this format unsuitable for most applications.
However, unstructured character-stream files are simple to manage and convenient for users to manipulate.
Thus, files requiring few operations on basic information units, such as source programs and object-code files, are well suited to unstructured character streams.

#### Structured Files (Record Files)
Structured files can be classified by record organization as follows:
##### Sequential Files
Records are arranged one after another, may have fixed or variable lengths, and may be stored sequentially or as a linked list. Access requires sequential searching. Sequential files have two structures:
1. The first is a serial structure: record order is unrelated to keys. Usually records are ordered by insertion time, with the first inserted as record 1, the next as record 2, and so on.
2. The second is an ordered structure: all records are arranged in key order.

For bulk record operations, reading or writing many records at a time, sequential files are the most efficient logical file type. They are also the only files that can be stored and used effectively on tape. However, searching, modifying, adding, or deleting an individual record is difficult.

##### Indexed Files

![alt text](/assets/os/image-17.png)

An index table records mappings between index numbers and actual physical addresses. Variable-length record files only support sequential searching, with high system overhead. An index table can speed retrieval; the table itself is a sequential file of fixed-length records. Files with many records or demanding access requirements need indexes for efficient access. In practice, indexes can improve access speed hundreds or thousands of times.

##### Indexed Sequential Files
Indexed sequential files combine sequential and indexed organization.
They divide all records in a sequential file into groups and create an index table with an entry for the first record of each group, containing its key value and a pointer to it.
### File Control Blocks and Index Nodes

####  File Control Blocks
A file control block (FCB) is a data structure storing the information needed to control a file, implementing “access by name.”
An ordered collection of FCBs is a file directory; each FCB is a directory entry.
To create a new file, the system allocates an FCB and stores it in the directory as an entry.
An FCB mainly contains:
1. Basic information, such as file name, physical location, logical structure, and physical structure.
2. Access-control information, such as file permissions.
3. Usage information, such as creation and modification times.

#### Index Nodes
Only file names are used when searching a directory file. The file's physical address need be read from an entry only after a matching directory entry is found.
In other words, the file's other descriptive information is neither used nor loaded into memory during directory searches.
Therefore, some systems (such as UNIX) separate file names from descriptive information, placing the latter in a separate data structure called an index node, or i-node.
Each directory entry contains only a file name and a pointer to the file's i-node.

### Physical File Structure


1. Contiguous allocation: each file must occupy a contiguous group of disk blocks.
2. Linked allocation: like a linked list, distributed noncontiguously. Pointers indicate where the next file is stored.
3. Indexed allocation: collect all disk-block numbers for each file together. When the file is accessed, load its corresponding block numbers into memory together.


### Directory Structure
Before considering file-system requirements, first consider operations performed at directory level, which helps explain the file system as a whole.
Search: when using a file, search the directory for its corresponding entry.
Create file: add an entry to the directory when creating a new file.
Delete file: remove the corresponding directory entry when deleting a file.
Display directory: users may request directory contents, such as all files and attributes in their directory.
Modify directory: some file attributes reside in the directory, so changing them requires changing the corresponding entry.
Consider the following directory structures:
1. **Single-Level Directory Structure**
The entire file system has only one directory table, with one entry per file.
To access a file, find its FCB by name, check validity, and perform the operation.
To create a file, first search all entries to ensure no duplicate name exists, then add an entry containing all FCB information.
To delete a file, locate its entry, reclaim its storage, and remove the entry.
**A single-level directory implements “access by name,” but has slow searches, prohibits duplicate file names, and makes sharing inconvenient. It is clearly unsuitable for multiuser operating systems.**

2. **Two-Level Directory Structure**
Single-level directories easily cause name confusion. A two-level scheme divides the directory into a Master File Directory (Master File Directory, MFD) and User File Directories (User File Directory, UFD).
Master directory entries record user names and the storage locations of their user directories.
User directory entries record FCB information for that user's files. A user accessing a file searches only their UFD. This resolves duplicate names between users and provides some file security.
**Two-level directories resolve duplicate file names between users and allow directory-level access restrictions.
However, they lack flexibility and cannot classify files.**
 3. **Tree Directory Structure**

 ![alt text](/assets/os/image-18.png)

Generalizing the two-level hierarchy produces a multilevel, or tree, directory structure.
A user identifies a file by its path name: a string joining all directory names and the data-file name along the route from the root with separators.
A path beginning at the root is an absolute path. With many levels, searching from the root every time wastes time, so a current directory is introduced. A process accesses files relative to it.
A user identifies a file with a relative path, joining all directory names and the data-file name along the route from the current directory with the separator /.
**A tree structure makes classification convenient, has a clear hierarchy, and supports more effective file management and protection.
However, finding a file requires accessing intermediate nodes level by level along its path, increasing disk accesses and inevitably affecting search speed.**

4. **Acyclic-Graph Directory Structure**
Tree directories facilitate classification but make sharing inconvenient. Adding directed edges pointing to the same nodes turns the directory into a directed acyclic graph.
An acyclic-graph directory is introduced to support file sharing.
If a shared node is simply deleted at one user's request, another sharing user cannot find it and encounters an error.
Therefore, assign each shared node a reference counter, incremented by 1 whenever a sharing link to the node is added;
When a user requests deletion, decrement the counter by 1. Actually delete the node only when the counter reaches 0; otherwise, delete only that user's sharing link.
A shared file (or directory) differs from a file copy (replica).
With two copies, each programmer sees a copy rather than the original; modifying one does not change the other's copy. A shared file has only one actual file, and all users see changes.
Acyclic-graph directories make sharing convenient but complicate system management.

### File Sharing
#### Index-Node-Based Sharing (Hard Links)

![alt text](/assets/os/image-19.png)

In a tree directory, sharing a file or subdirectory between two or more users requires linking it into their directories for convenient access. This method introduces index nodes: information such as physical file addresses and other attributes resides in the index node rather than the directory entry.
The directory contains only the file name and a pointer to its index node. The index node also holds a link count, count, indicating the number of user directory entries linked to it (and thus to the file).
When count=2, two user directory entries link to the file, meaning two users share it.
When user A creates a file, A becomes its owner and count is set to 1.
When user B wants to share it, add an entry in B's directory and point it to the file's index node.
The owner remains A and count=2. If A no longer needs the file, A cannot delete it directly.
Deleting the file would also delete its index node, leaving B's pointer dangling. B might be writing to the file and would lose access.
Therefore, A only decrements count by 1 and deletes the corresponding entry from A's own directory. B can continue using the file.
When Count=0, no users use the file, and the system deletes it.

####  File Sharing with Symbolic Links (Soft Links)

![alt text](/assets/os/image-20.png)

To let user B share user A's file F, the system can create a new LINK-type file, also named F, in B's directory, linking B's directory to file F.
The new file contains only the linked file F's path name. This method is called a symbolic link. 
The path name in the new file is treated only as a symbolic link. When B accesses linked file F and reads the new LINK-type file, the operating system follows its path name to read the file, thereby sharing F with B.
With symbolic-link sharing, only the file owner has a pointer to its index node.
Other sharing users have only the path name, without a pointer to the index node.
Thus, an owner deleting a shared file does not leave a dangling pointer. If other users access a deleted file through a symbolic link, access fails and the link is deleted without other effects. However, symbolic links still have problems. For example, if the owner deletes a shared file and someone creates another file with the same name at the same path before another user follows the link, the link remains valid but accesses a different file, causing an error.
When other users read a symbolically linked shared file, they must search directories along the path until reaching its index node. Each access may require multiple disk reads, increasing access overhead and disk-start frequency. The symbolic link's index node also consumes disk space. A major advantage is that network sharing requires only the network address of the machine holding the file and its path on that machine.
**Both linking methods have a common problem: each shared file has several names. Each additional link adds a name. Essentially, every user accesses the shared file through their own path. Traversing the entire file system therefore visits the same shared file multiple times.**
Hard links and soft links are static sharing methods. Another requirement is for two processes to operate on the same file simultaneously, which can be called dynamic sharing.

### File Protection
To prevent sharing from damaging files or allowing unauthorized modification, a file system must control access, resolving permissions to read, write, and execute files.
Corresponding file-protection mechanisms must therefore be established.
File protection uses passwords, encryption, access control, and other methods.
Passwords and encryption prevent others from accessing or stealing user files, while access control governs how users access files.
#### Access Types
File protection can begin by restricting access types. The main controllable types are:
Read: read from a file.
Write: write to a file.
Execute: load a file into memory and execute it.
Append: add information to the end of a file.
Delete: delete a file and release its space.
List: list file names and attributes.
Renaming, copying, editing, and other operations can also be controlled.
These high-level functions can be implemented by system programs invoking low-level system calls. Protection may be provided only at the lower level.
For example, copying can be performed through a series of read requests, so read access also gives users copying and printing permissions.
#### Access Control
The most common approach to access control is based on user identity.
The most common identity-based method adds an Access-Control List (Access-Control List, ACL) to each file and directory, specifying user names and their permitted access types.
Its advantage is support for complex access methods. Its disadvantage is unpredictable length and potentially complex space management; a compact access list addresses this.
Compact access lists use three user categories: owner, group, and others.
1. Owner: the user who created the file.

2. Group: users who need to share files and have similar access requirements.

3. Others: all other users in the system.

Only three fields are then needed to list permissions for these three categories.
When creating a file, its owner specifies the creator's user name and group. The system records the owner's name and group in the file's FCB.
Users access the file according to owner permissions if they are the owner, group permissions if they belong to the owner's group, and otherwise other-user permissions. UNIX uses this approach.
Passwords and encryption are two other access-control methods.
1. A password is supplied when a user creates a file. The system attaches it to the FCB and the user tells others permitted to share the file.
Access requests must supply the password. Time and space overhead are low, but storing the password directly inside the system is insufficiently secure.
2. Encryption means that users encrypt the file and access requires a key.
This provides strong confidentiality and saves storage space, but encoding and decoding take time.

Passwords and encryption prevent access or theft by others; they do not control the types of access users have.
### File-System Hierarchy
Modern operating systems have various file-system types (such as FAT32, NTFS, ext2, ext3, and ext4), so their hierarchies also differ.
A common hierarchy follows.
1. I/O control layer
Includes device drivers and interrupt handlers, passing information between memory and the hard-disk system. Drivers translate input commands into hardware-specific instructions, which controllers use to make I/O devices interact with the system.
2. Basic file system
Sends generic commands to the corresponding drivers to read and write physical disk blocks. This layer also has buffers, including caches for file systems, directories, and data blocks.
3. File-organization module
Translates logical addresses to physical addresses.
4. Logical file system.
Manages file-system metadata, including all file-system structures.

### File-System Layout
#### File-System Structure on Disk
File systems reside on disks. Most disks are divided into one or more partitions, each with an independent file system. A brief description follows:
1. The Master Boot Record (MBR) resides in sector 0 and boots the computer. It is followed by a partition table giving each partition's starting and ending addresses.
2. Boot block. Each partition begins with a uniform boot block.
3. Superblock. Contains all file-system information. It is loaded into the disk at computer startup or when the file system is used.
4. **Free-block information**. Management methods include:
	1. Free-space table
	This is a contiguous-allocation method similar to dynamic memory allocation, allocating contiguous storage to each file.
	The system builds a free-disk-block table for all free regions in external storage. Each region has an entry containing its sequence number, first block number, number of free blocks, and other information. Regions are ordered by increasing starting block number.
	Free disk regions are allocated similarly to dynamic memory allocation, using First Fit, Next Fit, and related algorithms.
	For example, when allocating free blocks to a new file, search entries sequentially until finding the first sufficiently large region, allocate it to the user, and update the table.
	Reclaiming released storage also resembles memory reclamation: check whether the reclaimed region adjoins the preceding or following regions at its insertion point in the free table, and merge adjacent regions.
	2. Free linked list

	![alt text](/assets/os/image-22.png)

	Link all free disk regions into a free list. Depending on the basic element, this is either a free-block list or a free-region list.
	A free-block list links all free disk space block by block.
	When a user requests storage for a new file, remove an appropriate number of blocks from the head and allocate them to the user.
	When a user deletes a file and releases storage, append the reclaimed blocks to the list's end.
	Allocating and reclaiming one block is very simple, but allocating blocks for a file may require many repeated operations.
	A free-region list links all free disk regions, each of which may contain several blocks.
	Each region contains a pointer to the next free region and information identifying its size in blocks.
	Region allocation resembles dynamic memory partitioning, usually using First Fit. Reclamation likewise merges the reclaimed region with adjacent free regions.
	3. Bitmap

	![alt text](/assets/os/image-23.png)

	A bitmap uses one binary bit to represent a disk block's usage; every block corresponds to one bit.
	A value of “0” means free; “1” means allocated.
	Block allocation:
	Scan the bitmap sequentially to find one or more bits valued “0.”
	Convert those bits to corresponding disk-block numbers.
	If a “0” bit lies at row i, column j, calculate its block number as follows (n is the number of bits per row):
	$$b = n (i-1) + j$$

	4. Grouped linking

	![alt text](/assets/os/image-24.png)

	Free-space tables and free lists are unsuitable for large file systems because they become too large.
	UNIX uses grouped linking, combining free-space tables and free lists to overcome excessive table size.
	The idea is to store the addresses of n sequential free sectors in the first free sector, then store another group of sequential free-sector addresses in the following free sector, continuing until all free sectors are linked.
	The system needs only a pointer to the first free sector.
	The “bit-vector” table describing free file-storage space, or the first grouped-link block, together with directory and file-region layout information, must reside in secondary storage, usually at the volume's beginning. In UNIX this is called the “superblock.”
	Before operating on volume files, read the “superblock” into system-space main memory, and keep the memory and secondary-storage versions consistent.
### Virtual File System VFS
*“I'm dying—why is there so much file-management material?”*
Different external-storage devices support different file systems: for example, (UNIX) disks support UFS, external hard drives support NTFS, and USB drives support FAT.
Different file systems may define different function interfaces (names, parameters, etc.).
Different file systems may store file information in different data structures (some use index nodes, inode).
**The operating system kernel provides a virtual file system, offering user programs a uniform interface to file-system operations and hiding differences and operational details between file systems.**
The virtual file system defines four objects:
1. Superblock object
2. Index-node object
3. Directory-entry object
4. File object
These implement a uniform file interface for users.
### Disks and Some Disk Algorithms
#### Structure
A disk (Disk) is a circular metal or plastic platter coated with magnetic material. A conducting coil called a head accesses its data.
During reading/writing, the head remains stationary while the disk spins rapidly underneath.
Data resides in concentric circles called tracks. Each track is as wide as the head, and a surface has thousands of tracks. Tracks are divided into hundreds of sectors, each storing a fixed amount (usually 512B); a sector is called a disk block. Gaps separate adjacent tracks and sectors to avoid precision errors.
Because sectors subtend fixed central angles, density increases from outer to inner tracks. Disk capacity is limited by the innermost track's maximum recording density.
A disk sits in a disk drive comprising a head arm, a spindle rotating the disk, and electronics for data input/output.
Tracks at the same relative position on all platters form a cylinder. With this physical organization, a sector is the smallest addressable unit. Disk addresses use “cylinder number • surface number • sector number (or block number).” 
#### Disk Algorithms (Important~)
1. First Come First Served (First Come First Served, FCFS) Algorithm

![alt text](/assets/os/image-25.png)

FCFS schedules disk access in process-request arrival order and is the simplest scheduling algorithm. With few accessing processes and mostly clustered file sectors, it may perform well; with many processes competing for the disk, its performance often approaches random scheduling.
2.  Shortest Seek Time First (Shortest Seek Time First, SSTF) Algorithm

![alt text](/assets/os/image-26.png)

SSTF selects the requested track closest to the current head position, minimizing each seek time.
Always choosing the shortest seek does not guarantee the lowest average seek time, but performs better than FCFS.
This algorithm can cause “starvation.”
3. SCAN Algorithm (Also Called the Elevator Algorithm)

![alt text](/assets/os/image-27.png)

SCAN serves next the request closest to the current track in the head's current direction of travel.
Its head movement resembles an elevator, hence the name elevator scheduling. SCAN is unfair to recently scanned areas, so its access locality is worse than FCFS and SSTF.
4. Circular SCAN (Circulair SCAN, C-SCAN) Algorithm

![alt text](/assets/os/image-28.png)

Building on SCAN, the head serves requests only while moving in one direction, returning rapidly to the starting end without servicing requests.
Because SCAN favors requests near the innermost or outermost tracks, the improved C-SCAN algorithm avoids this issue.

***
## VIII. IO
*“Knowledge cannot replace friendship. I'd rather be an idiot than lose you. --Patrick Star”*
### I/O Devices and Their Classification
I/O device management is the most disorderly and challenging part of operating system design.
Because it encompasses devices from many fields and their associated applications, a general, consistent design is difficult.
Before studying device management, first understand specific I/O device types.
1. Classification by characteristics
	I/O devices in computer systems can be classified by usage characteristics as follows:
	1) Human-computer interaction peripherals: devices for interaction with users, such as printers, displays, mice, and keyboards. Data exchange is relatively slow, usually byte by byte.
	2) Storage devices: devices storing programs and data, such as disks, tapes, and optical discs. They exchange data relatively quickly, usually in multibyte blocks.
	3) Network communication devices: devices communicating with remote equipment, such as network interfaces and modems. Their speeds lie between the previous categories, and their usage and management differ greatly from both.
2. Classification by transfer rate:
	Low-speed devices: a few to several hundred bytes per second, such as keyboards and mice. Medium-speed devices: thousands to tens of thousands of bytes per second, such as line and laser printers. High-speed devices: hundreds of kilobytes to gigabytes, such as tape, disk, and optical-disc drives.
3. Classification by information-exchange unit:
	Block devices: storage devices are called block devices because information is always accessed in data blocks. They are structured devices, such as disks. Disk devices have relatively high transfer rates and are addressable, allowing random reads/writes to any block.
	Character devices: data input/output devices are called character devices because characters are their basic transfer unit. They are unstructured devices, such as interactive terminals and printers. Their main characteristics are low transfer rates, lack of addressability, and frequent use of interrupt-driven input/output.
### I/O (Input/Output) Control Methods
This section draws heavily on computer organization, which you should already understand, so it will not be discussed in excessive detail.
1.  Programmed Direct Control
For every word read, the CPU repeatedly checks peripheral status until the word is confirmed to be in the I/O controller's data register.
Programmed direct control is simple and easy to implement, but its drawback is clear: cpu and I/O devices can only work serially, resulting in very low CPU utilization.
2. Interrupt-Driven I/O
The idea is to let I/O devices interrupt the CPU and request service, “freeing” the CPU to do useful work after issuing a read command to the controller. This is more efficient than direct programmed control, but every word transferred between memory and the I/O controller still passes through the CPU, consuming considerable CPU time.
3. **DMA**

![alt text](/assets/os/image-29.png)

There is no harm in reviewing this more often.
With interrupt-driven I/O, data between devices and memory must pass through CPU registers, limiting speed. DMA (direct memory access) creates a direct data-exchange path between devices and memory, completely “freeing” the CPU. DMA characteristics are:
	1. The basic unit is a data block.
	2. Data goes directly from the device to memory, or vice versa.

CPU intervention is required only at the start and end of transferring one or more blocks; the DMA controller manages the entire block transfer.
The main difference is that interrupt-driven I/O interrupts the CPU whenever a data item needs transfer, **while DMA interrupts the CPU only after the entire requested batch has been transferred**. Furthermore, interrupt-driven transfers are controlled by the CPU during interrupt handling, while DMA transfers are controlled by the DMA controller.
4. Channel Control
An I/O channel is a processor dedicated to input/output. Channel I/O extends DMA and further reduces CPU intervention: instead of intervening for each block read (or write), the CPU intervenes for a group of blocks and related control and management. It also enables parallel operation of the CPU, channel, and I/O devices, improving overall resource utilization.
**The difference between I/O channels and DMA: DMA requires the CPU to control block size and memory transfer location, while a channel controls this information itself.**

### I/O Subsystem Hierarchy
*“I can only take you this far. You must walk the rest of the way yourself. Do not look back.”*

![alt text](/assets/os/image-30.png)

This section is **very important**; review it carefully.
I/O software spans a broad range: it is closely connected to hardware below and interacts directly with users above. It also relates to process, memory, and file management, all of which may require it to perform I/O.
To give complex I/O software a clear structure, portability, and adaptability, layered architectures are widely used. System I/O functions are organized into layers, each using services from below to perform subfunctions, hiding implementation details and providing services above.
As long as interlayer interfaces remain unchanged, modifying one layer does not require changes above or below it. Only the bottom layer involves specific hardware characteristics.
The whole I/O system can be viewed as four layers, with the following functions:
#### User-Level I/O Software
Provides user interaction interfaces. Users can directly invoke I/O-related library functions at user level to operate devices.
Most I/O software resides in the operating system, but a small portion resides at user level, including library functions linked to user programs and programs running entirely outside the kernel.
User-level software must obtain operating system services through system calls.

####  Device-Independent Software
Implements a uniform interface between user programs and drivers, device commands, protection, allocation, and release, while providing necessary storage for device management and data transfer.
Device independence, also called device agnosticism, makes applications independent of the particular physical devices used. Logical and physical devices are introduced to achieve this.
Applications request device types using logical device names; during actual execution, these must be mapped to physical device names.
Benefits of logical device names include:

1. Greater flexibility in device allocation;

2. Easier I/O redirection: the device used for I/O can be changed (redirected) without changing the application.

3. Achieving device independence requires a layer of device-independent software above drivers.

Overall, its main functions fall into two categories:

1. Perform operations common to all devices: allocation and reclamation; logical-to-physical name mapping; protection against direct user access; buffer management; error control; and uniform device-independent logical blocks that hide differences in exchange-unit sizes and transfer rates.

2. Provide a uniform interface to the user (or file) layer. Every device should expose the same interface. For example, applications use read/write commands uniformly for different devices.

#### Device Drivers
Drivers are directly related to hardware and implement the system's specific device-operation commands, driving I/O devices.
Typically, each device class has a driver, a communication program between I/O processes and device controllers, often existing as a process.
Drivers provide standard interfaces to upper-level programs and encapsulate device differences. They receive abstract I/O requests such as read and write, convert them into specific requests, and send them to controllers to operate devices. They also pass controller signals to upper-level software.
This hides controller differences from the I/O kernel subsystem.

#### Interrupt Handlers:
Save the interrupted process's CPU environment, enter the corresponding handler, and return to the process after handling and restoring its context.
Main tasks include switching process contexts, testing interrupt signal sources, reading device status, and modifying process states.
Because interrupt handling is closely related to hardware, it should be hidden from users as much as possible and placed at the lowest operating-system level, with minimal interaction from other parts.

#### Hardware Devices
 I/O devices usually have mechanical and electronic components, separated for modularity and generality. The electronic component is the device controller (or adapter), usually a printed circuit board in a motherboard expansion slot on a personal computer; the mechanical component is the device itself.
Controllers communicate with the CPU through registers. On some computers, these occupy part of the memory address space, called memory-mapped I/O; others use dedicated I/O addresses, with independently addressed registers.
The operating system performs I/O by writing command words to controller registers. After the controller receives a command, the CPU can do other work while the controller completes the operation itself.
When the command finishes, the controller issues an interrupt. The operating system regains CPU control and checks the result, again reading controller registers for results and device status.
The controller's main functions are:

1. Receive and recognize CPU or channel commands, such as read, write, and seek commands for a disk controller.

2. Exchange data between device and controller, and between controller and main memory through a data bus or channel.

3. Detect and record device and controller status for CPU handling.

4. Recognize device addresses.
### Caching
#### Cache
Operating systems use disk caching to improve disk I/O speed. Accessing a cached copy is more efficient than accessing original data.

For example, instructions of a running process reside on disk and in physical memory, and are also copied into the CPU's level-two and level-one caches.

However, disk caching does not mean the usual small, fast memory between CPU and main memory. It uses main-memory space to temporarily hold information read from a series of disk blocks.

Thus, logically the disk cache belongs to the disk, while physically it consists of disk blocks resident in memory.

There are two forms: a separate fixed-size memory area devoted to disk caching, or unused memory treated as a buffer pool shared by demand paging and disk I/O.
#### Buffers
The main reasons for introducing buffers into device management are:

1. Reduce the speed mismatch between CPU and I/O devices.

2. Reduce CPU interrupt frequency and relax interrupt-response-time constraints.

3. Resolve mismatches in basic data-unit size (data granularity).

4. Increase parallelism between CPU and I/O devices.

Implementation methods include:

1. Hardware buffers, generally avoided except at critical points because of their high cost.

2. Buffers in memory.
Depending on the number of buffers configured, buffering can be classified as follows:

Let T be the time to transfer data from an IO device to a buffer, M the time from buffer to working area, and C the working-area processing time.
##### Single Buffering


A single buffer is placed between the device and processor. Exchanged data is first written into it, then retrieved by the device or processor requiring it.

For block-device input, assume T is the time to read a disk block into the buffer, M the operating system's time to transfer it to the user area, and C the CPU's processing time for the block.

Because T and C can overlap, processing each block takes M+T when T>C, and M+C otherwise. Thus, the per-block processing time is 
$$Max(C, T)+M$$

![2](/assets/os/2.png)

##### Double Buffering
With single buffering, the CPU is idle during transfer time M, motivating double buffering.
The device first fills buffer 1, then starts filling buffer 2. Meanwhile, the processor retrieves data from buffer 1 for the user process. When that processing finishes, if buffer 2 is full, the processor retrieves its data while the device fills buffer 1 again.
Double buffering increases parallel operation between the processor and input device.
The per-block processing time is approximately MAX(C+M, T).
If C < T, the block device can provide continuous input;
If C > T, the CPU need not wait for device input.
For character devices using line input, double buffering lets users enter the next line into the second buffer while the CPU executes commands from the first line.
With single buffering, users must wait until one line has been fully extracted before entering another.
Summary: average time per data block with double buffering
$$MAX(C+M,T)$$

![alt text](/assets/os/image.png)


##### Circular Buffering
Multiple equal-sized buffers are linked, each pointing to the next, with the last pointing to the first to form a ring.
Circular buffering for input/output also requires two pointers, in and out.
For input, data is first received from the device into a buffer; in points to the first empty buffer available for input. When a running process needs data, it takes a full buffer from the ring and extracts its data; out points to the first full buffer available for extraction. Output reverses this process.

##### Buffer Pool
A buffer pool consists of system-shared buffers organized by usage into three queues: empty buffers, buffers full of input data (input queue), and buffers full of output data (output queue). Four working-buffer types are also needed: receiving input, extracting input, receiving output, and extracting output.
When an input process needs to input data, it removes an empty buffer from the head of the empty queue, uses it as an input-receiving working buffer, fills it, and appends it to the input queue.

When a computing process needs input, it takes a buffer from the input queue as an input-extracting working buffer, extracts its data, and returns it to the empty queue's tail when finished.

When a computing process needs output, it takes an empty buffer from the empty queue's head as an output-receiving working buffer, fills it with output data, and appends it to the output queue.

When output is needed, the output process takes a full buffer from the output queue as an output-extracting working buffer, extracts its data, and returns it to the empty queue's tail.

![1](/assets/os/1.png)

### Comparing Caches and Buffers

![alt text](/assets/os/image-1.png)

### Input/Output (I/O) Device Allocation and Reclamation
####  Overview of Device Allocation
Device allocation assigns required devices according to users' I/O requests. The overall principle is to maximize efficiency and keep devices busy while preventing deadlocks caused by unreasonable allocation.
Based on device characteristics, the following three usage methods correspond to exclusive, shared, and virtual devices.

1) Exclusive use. When a requested device is free, it is allocated exclusively. Other processes cannot request it until it is released. For example, a printer must be used exclusively; otherwise, alternating different jobs on the same sheet would make the output unreadable.

2) Time-shared use. Exclusive use has low utilization. If exclusivity is unnecessary, time sharing improves utilization. For example, disk I/O requests from different processes can alternate over time.

3) SPOOLing use. SPOOLing, or simulated offline I/O, originated in batch operating systems. Applying it to devices essentially batches I/O operations.

#### Device-Allocation Data Structures
The main structures are the Device Control Table (DCT), Controller Control Table (COCT), Channel Control Table (CHCT), and System Device Table (SDT), with these functions:
1. Device Control Table DCT: the system creates one per device.

![alt text](/assets/os/image-2.png)

It records device characteristics and connection to the I/O controller. It includes device identifier, type, status, and a pointer to the controller's COCT.
Device status indicates busy or idle; the device-queue pointer identifies the queue of waiting processes; the control-table pointer identifies the connected controller.
2. Controller Control Table COCT: each controller has one, as in Figure 5-10a. It reflects controller usage and channel connections.
3. Channel Control Table CHCT: each channel has one, as in Figure 5-10b.
4. System Device Table SDT: the whole system has one, as in Figure 5-10c. It records all connected physical devices, one entry per device.

![alt text](/assets/os/image-3.png)

#### Device-Allocation Policies
1) Principles: allocation should consider device characteristics, user requirements, and system configuration. It must maximize device utilization, avoid process deadlocks, and isolate user programs from specific devices.

2) Methods: static allocation and dynamic allocation.
Static allocation primarily serves exclusive devices. Before a user job begins, the system allocates all required devices, controllers (and channels) at once. They remain occupied until the job is terminated. This prevents deadlock but has low device utilization, so it does not satisfy the overall allocation principle.
Dynamic allocation occurs as needed during execution. A process requests a device through a system call; the system allocates the needed device and I/O controller according to predetermined policy and releases them immediately after use. This improves utilization but can cause deadlocks if the algorithm is inappropriate.

3) Algorithms: common dynamic algorithms include first-requested-first-allocated and highest-priority-first.

Exclusive devices can use either method, but often use static allocation before job execution. Shared devices generally use dynamic allocation across multiple processes, while only one occupies a device during each unit of I/O transfer time. First-requested-first-allocated and highest-priority-first are common algorithms.
#### Safety of Device Allocation
Safety means preventing process deadlocks during allocation.
1) Safe allocation: a process blocks after every I/O request and wakes only when the operation completes. Once it obtains a device, it blocks, cannot request other resources, and holds no resources while blocked. The advantage is safe allocation; the disadvantage is serial operation of CPU and I/O devices for the same process.
2) Unsafe allocation: a process continues after an I/O request and may issue second and third requests as needed. It blocks only if a requested device is occupied. A process can operate multiple devices simultaneously and progress quickly, but allocation may cause deadlock.
####  Mapping Logical Device Names to Physical Device Names
Device independence is introduced to improve allocation flexibility, utilization, and I/O redirection. It means applications are independent of the specific physical devices used.

Applications request device types by logical names, and a Logical Unit Table (Logical Unit Table, LUT) maps these to physical names.

LUT entries contain logical and physical device names and driver entry addresses. When a process requests a device by logical name, the system allocates a corresponding physical device and creates an LUT entry. Subsequent I/0 requests by logical name locate the device and driver by searching LUT.

Logical device tables can be established in two ways:
One LUT for the whole system: all process allocations are recorded together, so duplicate logical names are prohibited. This mainly suits single-user systems.
One LUT per user: on login, the system creates a process and an LUT for the user and stores the table in the process's PCB.
#### SPOOLing (Simulated Offline I/O)
Offline input/output was introduced to reduce the mismatch between fast CPUs and slow I/O devices.
It uses a dedicated peripheral controller to transfer data from slow I/O devices to fast disks, or vice versa.
SPOOLing means Simultaneous Peripheral Operations On-Line, also called simulated offline input/output. It turns exclusive devices into shared devices.
The SPOOLing system is shown below.

![alt text](/assets/os/image-4.png)

**Input and Output Wells**
Two disk storage areas. The input well simulates the disk used for offline input and holds data from I/O devices.
The output well simulates the disk used for offline output and holds user-program output.
**Input and Output Buffers**
Two memory buffers. The input buffer temporarily holds input-device data before sending it to the input well. The output buffer holds data from the output well before sending it to the output device.
**Input and Output Processes**
The input process simulates the offline peripheral controller, transferring requested data from the input device through the input buffer to the input well.
When the CPU needs input, it reads directly from the input well into memory. The output process simulates the offline output controller, first transferring requested output from memory to the output well, then through the output buffer to the output device when it becomes idle.
A shared printer is an example of SPOOLing, widely used in multiuser systems and local-area networks.
When a user process requests printing, SPOOLing accepts the request but does not immediately allocate the printer. It does only two things:
The output process requests a free disk-block region in the output well and stores the print data there.
It then requests a blank user print-request table, fills in the requirements, and places it on the print-request queue.
SPOOLing's main characteristics are faster I/O, conversion of exclusive devices to shared devices, and virtual-device functionality.
## ?TIPS Section
*"You know, operating systems have always been my good friend. I am terrifyingly strong now. I am omnipotent, I am invincible!...."*
1. A semaphore's absolute value \|a\| represents the processes waiting for it. For example, a=-3 indicates three waiting processes.
2. Deadlock versus starvation: in deadlock, processes hold resources wanted by one another and cannot proceed; starvation is endless waiting.
3. Using a TLB can reduce two memory accesses to one.
4. Resident-set allocation policies include fixed allocation with local replacement, variable allocation with local replacement, and variable allocation with global replacement. There is **no fixed allocation with global replacement**, because it cannot be done.
5. File names are not part of the open-file table: once the FCB is located on disk, the system no longer uses the name for it. WINDOWS uses file handles to locate files.
6. Files have two **logical structures**: unstructured, also called **stream files**, and structured, or record files.
7. Structured files' **organization forms** include sequential, indexed, and indexed sequential files.
8. Three allocation methods exist for file **physical structures**: contiguous, linked, and indexed allocation.
	1. Linked structures do not support random access.
	2. Contiguous structures are inconvenient to extend.
	3. **Indexed structures support random access and easy extension**.
9. In a file system, total index nodes = total files, independent of an individual file's length. More indirect-address levels, more address entries, and larger file blocks allow larger individual files.
10. In disk scheduling, CSCAN reaches one end, returns directly to the other, then handles nearby requests. SCAN reaches one end and handles requests while moving toward the other.
11. With DMA, the CPU participates only in initial setup and final DMA completion handling. The usual workflow is preprocessing, data transfer, and interrupt completion handling.
12. I/O subsystem hierarchy, top to bottom: user layer, device-independent layer, device-driver layer, interrupt layer, hardware layer.


\<References\>
1. [Operating Systems](https://houbb.github.io/2020/10/04/os-09-memory-virtul)