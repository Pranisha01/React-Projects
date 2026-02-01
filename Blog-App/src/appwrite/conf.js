/* eslint-disable no-useless-catch */
//all major configuration related to appwrite will be done here
import config from "../config/config";
import { Client, ID, Storage, Query, TablesDB } from "appwrite";

export class Service {
  client = new Client();
  tablesDB;
  bucket; //storage

  constructor() {
    this.client
      .setEndpoint(config.appwriteUrl)
      .setProject(config.appwriteProjectId);

    //
    this.tablesDB = new TablesDB(this.client);

    this.bucket = new Storage(this.client);
  }

  //method to create a post -  createRow in appwrite
  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.tablesDB.createRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
        data: {
          title,
          content,
          featuredImage,
          status,
          userId,
        },
      });
    } catch (error) {
      console.log("Appwirte service :: createPost :: error", error);
      //   throw error;
      return null;
    }
  }

  //method to update the post - updateRow in appwrite
  async updatepost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.tablesDB.updateRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
        data: {
          title,
          content,
          featuredImage,
          status,
        },
      });
    } catch (error) {
      console.log("Appwirte service :: updatePost :: error", error);
    }
  }

  //method to delete post - deleteRow in appwrite
  async deletePost(slug) {
    try {
      await this.tablesDB.deleteRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
      });
      return true;
    } catch (error) {
      console.log("Appwirte service :: deletePost :: error", error);
      return false;
    }
  }

  //method to fetch single post - getRow in appwrite
  async getPost(slug) {
    try {
      return await this.tablesDB.getRow({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        rowId: slug,
      });
    } catch (error) {
      console.log("Appwirte service :: getPost :: error", error);
    }
  }

  //method to fetch all posts - listRows in appwrite by using queries
  async getAllPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.tablesDB.listRows({
        databaseId: config.appwriteDatabaseId,
        tableId: config.appwriteCollectionId,
        queries,
      });
    } catch (error) {
      console.log("Appwirte service :: getAllPosts :: error", error);
      return false;
    }
  }

  //file upload service - Storage createFile in appwrite
  async uploadFile(file) {
    try {
      return await this.bucket.createFile({
        bucketId: config.appwriteBucketId,
        fileId: ID.unique(),
        file,
      });
    } catch (error) {
      console.log("Appwirte service :: uploadFile :: error", error);
      return false;
    }
  }

  //method to delete file - Storage deleteFile in appwrite
  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile({
        bucketId: config.appwriteBucketId,
        fileId,
      });
      return true;
    } catch (error) {
      console.log("Appwirte service :: deleteFile :: error", error);
      return false;
    }
  }

  //method to get file preview URL - Storage getFilePreview in appwrite
  getFilePreview(fileId) {
    return this.bucket.getFilePreview({
      bucketId: config.appwriteBucketId,
      fileId,
    });
  }
}

const service = new Service();

export default service;
