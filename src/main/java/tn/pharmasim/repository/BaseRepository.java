package tn.pharmasim.repository;

import static com.mongodb.client.model.Filters.eq;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.bson.conversions.Bson;

import com.mongodb.client.ClientSession;
import com.mongodb.client.MongoCollection;

import tn.pharmasim.config.MongoConfig;

public abstract class BaseRepository<T> {

    protected final MongoCollection<T> collection;

    protected BaseRepository(String collectionName, Class<T> type) {
        this.collection = MongoConfig.database().getCollection(collectionName, type);
    }

    public MongoCollection<T> collection() {
        return collection;
    }

    public List<T> findAll() {
        return collection.find().into(new ArrayList<>());
    }

    public List<T> find(Bson filter) {
        return collection.find(filter).into(new ArrayList<>());
    }

    public Optional<T> findById(String id) {
        return Optional.ofNullable(collection.find(eq("_id", id)).first());
    }

    public boolean existsById(String id) {
        return collection.countDocuments(eq("_id", id)) > 0;
    }

    public void insert(T entity) {
        collection.insertOne(entity);
    }

    public boolean replace(String id, T entity) {
        return collection.replaceOne(eq("_id", id), entity).getMatchedCount() > 0;
    }

    public boolean delete(String id) {
        return collection.deleteOne(eq("_id", id)).getDeletedCount() > 0;
    }

    // ---- versions utilisables à l'intérieur d'une transaction ----

    public Optional<T> findById(ClientSession session, String id) {
        return Optional.ofNullable(collection.find(session, eq("_id", id)).first());
    }

    public void insert(ClientSession session, T entity) {
        collection.insertOne(session, entity);
    }

    public boolean delete(ClientSession session, String id) {
        return collection.deleteOne(session, eq("_id", id)).getDeletedCount() > 0;
    }
}
