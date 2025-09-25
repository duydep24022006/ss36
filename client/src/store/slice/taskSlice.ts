export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const getAllTask = createAsyncThunk<Task[]>(
  "task/getAllTask",
  async () => {
    try {
      const response = await axios.get("http://localhost:8080/task");
      return response.data;
    } catch (error) {
      console.error(error);
      return [];
    }
  }
);
export const postTask = createAsyncThunk<Task, Task>(
  "task/postTask",
  async (newTask) => {
    try {
      const response = await axios.post("http://localhost:8080/task", newTask);
      return response.data;
    } catch (error) {
      console.log(error);
      return;
    }
  }
);
export const deleteTask = createAsyncThunk<string, string>(
  "task/deleteTask",
  async (id: string) => {
    try {
      const response = await axios.delete(`http://localhost:8080/task/${id}`);
      return response.data;
    } catch (error) {
      console.log(error);
      return;
    }
  }
);
interface TaskState {
  task: Task[];
}

const initialState: TaskState = {
  task: [],
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllTask.pending, () => {
        console.log("Đang xử lý...");
      })
      .addCase(getAllTask.fulfilled, (state, action) => {
        state.task = action.payload.map((t: Task) => ({
          id: String(t.id),
          title: t.title ?? "",
          completed: !!t.completed,
          priority: t.priority ?? "low",
        }));
      })
      .addCase(getAllTask.rejected, () => {
        console.log("Lỗi khi lấy task!");
      })
      .addCase(postTask.fulfilled, (state, action) => {
        state.task.push(action.payload);
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.task = state.task.filter((item) => item.id !== action.meta.arg);
      });
  },
});

export default taskSlice.reducer;
